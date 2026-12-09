import OpenAI from "openai";

import { availableCurrencies, isLocalCurrency } from "@/config/pricing";
import { isLanguage, type AppLanguage } from "@/i18n/settings";
import { buildSystemPrompt } from "@/lib/qa/knowledge";
import { QUICK_LINK_TOKEN_PATTERN, quickLinksFor } from "@/lib/qa/quick-links";
import { checkRateLimit } from "@/lib/qa/rate-limit";

export const maxDuration = 30;

const NIM_BASE_URL = "https://integrate.api.nvidia.com/v1";
// nvidia/nemotron-3-nano-30b-a3b hit end of life on 2026-09-01 and started
// returning 410, which surfaced as a generic error in the chat. Check
// https://integrate.api.nvidia.com/v1/models before changing this.
const QA_MODEL = "nvidia/nemotron-3.5-lightning-30b-a3b";
const MAX_MESSAGE_LENGTH = 500;
const MAX_HISTORY_ITEMS = 12;
const MAX_HISTORY_ITEM_LENGTH = 1000;
// Reasoning is off. This model thinks before it answers, and the whole
// <think> block is stripped before anything reaches the client, so the user
// stares at a typing indicator for the entire time. Measured on the real
// prompt: budget 1024 => ~16s to the first visible token, and omitting the
// field entirely (the model's own default) => 20-50s. At 0 it is ~1s, with no
// loss of answer quality for these short grounded replies. Do not raise it
// without re-measuring.
const REASONING_BUDGET = 0;
// Headroom, not a target: answers are normally 2-4 sentences, but a visitor
// who asks for "everything in detail" gets a long one, and 700 cut those off
// mid-word. Streaming stops at the model's natural end, so a high cap costs
// nothing on normal replies.
const MAX_OUTPUT_TOKENS = 2048;

interface QaHistoryItem {
  role: "user" | "assistant";
  content: string;
}

interface QaRequest {
  message: string;
  language: AppLanguage;
  history: QaHistoryItem[];
}

function parseRequest(payload: unknown): QaRequest | null {
  if (typeof payload !== "object" || payload === null) return null;

  const { message, language, history } = payload as Record<string, unknown>;

  if (
    typeof message !== "string" ||
    message.trim().length === 0 ||
    message.length > MAX_MESSAGE_LENGTH
  ) {
    return null;
  }

  if (typeof language !== "string" || !isLanguage(language)) {
    return null;
  }

  if (!Array.isArray(history)) return null;

  const sanitizedHistory: QaHistoryItem[] = [];

  for (const item of history.slice(-MAX_HISTORY_ITEMS)) {
    if (typeof item !== "object" || item === null) return null;

    const { role, content } = item as Record<string, unknown>;

    if (role !== "user" && role !== "assistant") return null;
    if (typeof content !== "string") return null;

    sanitizedHistory.push({
      role,
      content: content.slice(0, MAX_HISTORY_ITEM_LENGTH),
    });
  }

  return { message: message.trim(), language, history: sanitizedHistory };
}

/**
 * Enforces the output rules the prompt asks for but the model does not
 * reliably follow: no em/en dashes, no markdown bold, and no quick-link
 * tokens of its own (the route appends those itself).
 *
 * It holds back a trailing run of whitespace, dashes, asterisks or a partial
 * "[[token" because any of those can straddle a chunk boundary ("end to end"
 * + "— Octopora"), which would otherwise leave a stray space before a comma
 * or emit half a token.
 */
function createTextFilter() {
  let carry = "";
  let atStart = true;

  const clean = (text: string) =>
    text
      .replace(QUICK_LINK_TOKEN_PATTERN, "")
      .replace(/\*\*/g, "")
      .replace(/\s*[—–]\s*/g, ", ")
      .replace(/\s+,/g, ",")
      // The model echoes the visitor's phrasing ("Puis-je voir votre CV ?" ->
      // "Votre CV est disponible"). Only Achref's own artifacts are rewritten,
      // so "votre équipe" or "your team" are left alone.
      .replace(/\byour\b(?=\s+(resume|cv|projects?|skills)\b)/gi, "my")
      .replace(/\bvotre\b(?=\s+(CV|portfolio)\b)/gi, "mon")
      .replace(/\bvos\b(?=\s+(projets?|comp[ée]tences?)\b)/gi, "mes");

  // Hold the trailing partial word (with its leading spaces) so a dash or a
  // "[[token]]" is never split across a chunk boundary. A possessive rewrite
  // spans two words, so when the remainder would end on the trigger word,
  // hold that back as well and let the pair arrive together.
  const heldFrom = (text: string) => {
    const word = text.match(/(\s*\S*)$/)?.[1] ?? "";
    const head = text.slice(0, text.length - word.length);
    const trigger = head.match(/\s*\b(?:your|votre|vos)$/i);

    return trigger ? trigger[0] + word : word;
  };

  // A rewritten "Votre CV" becomes "mon CV", and the model sometimes opens on
  // a lowercase label ("frontend: React"). Either way the answer should start
  // with a capital.
  const capitalizeOpening = (text: string) => {
    if (!atStart) return text;
    const index = text.search(/\S/);

    if (index === -1) return text;
    atStart = false;

    return (
      text.slice(0, index) + text[index].toUpperCase() + text.slice(index + 1)
    );
  };

  return {
    process(chunk: string): string {
      const text = carry + chunk;

      carry = heldFrom(text);

      return capitalizeOpening(
        clean(text.slice(0, text.length - carry.length)),
      );
    },
    flush(): string {
      const tail = capitalizeOpening(clean(carry));

      carry = "";

      return tail;
    },
  };
}

/**
 * Strips <think>…</think> reasoning blocks from a streamed response, handling
 * tags split across chunk boundaries.
 */
function createThinkFilter() {
  let inside = false;
  let carry = "";

  const partialTagSuffix = (text: string, tag: string) => {
    const max = Math.min(text.length, tag.length - 1);

    for (let length = max; length > 0; length--) {
      if (tag.startsWith(text.slice(text.length - length))) {
        return text.slice(text.length - length);
      }
    }

    return "";
  };

  const process = (chunk: string): string => {
    let text = carry + chunk;

    carry = "";
    let output = "";

    while (text.length > 0) {
      if (inside) {
        const closeIndex = text.indexOf("</think>");

        if (closeIndex === -1) {
          carry = partialTagSuffix(text, "</think>");

          return output;
        }

        text = text.slice(closeIndex + "</think>".length);
        inside = false;
      } else {
        const openIndex = text.indexOf("<think>");

        if (openIndex === -1) {
          const partial = partialTagSuffix(text, "<think>");

          output += text.slice(0, text.length - partial.length);
          carry = partial;

          return output;
        }

        output += text.slice(0, openIndex);
        text = text.slice(openIndex + "<think>".length);
        inside = true;
      }
    }

    return output;
  };

  // At stream end a withheld "<"-prefix carry is legitimate answer text.
  const flush = (): string => {
    const leftover = inside ? "" : carry;

    carry = "";

    return leftover;
  };

  return { process, flush };
}

export async function GET() {
  return Response.json({ aiEnabled: Boolean(process.env.NVIDIA_API_KEY) });
}

export async function POST(req: Request) {
  if (!process.env.NVIDIA_API_KEY) {
    return Response.json({ error: "ai_unavailable" }, { status: 503 });
  }

  let payload: unknown;

  try {
    payload = await req.json();
  } catch {
    return Response.json({ error: "invalid_request" }, { status: 400 });
  }

  const request = parseRequest(payload);

  if (!request) {
    return Response.json({ error: "invalid_request" }, { status: 400 });
  }

  const clientIp = (req.headers.get("x-forwarded-for") ?? "unknown")
    .split(",")[0]
    .trim();

  if (!checkRateLimit(clientIp)) {
    return Response.json({ error: "rate_limited" }, { status: 429 });
  }

  // Local TND prices go into the prompt only for visitors in Tunisia.
  const localPrices = availableCurrencies(
    req.headers.get("x-vercel-ip-country"),
  ).some(isLocalCurrency);

  const nim = new OpenAI({
    apiKey: process.env.NVIDIA_API_KEY,
    baseURL: NIM_BASE_URL,
  });

  const params: OpenAI.Chat.Completions.ChatCompletionCreateParamsStreaming = {
    model: QA_MODEL,
    messages: [
      {
        role: "system",
        content: buildSystemPrompt(request.language, { localPrices }),
      },
      ...request.history,
      { role: "user", content: request.message },
    ],
    temperature: 1,
    top_p: 1,
    max_tokens: MAX_OUTPUT_TOKENS,
    stream: true,
  };

  try {
    const completion = await nim.chat.completions.create(
      // reasoning_budget is an NVIDIA NIM extension not covered by the
      // OpenAI SDK types.
      { ...params, reasoning_budget: REASONING_BUDGET } as typeof params,
      { signal: req.signal },
    );

    const encoder = new TextEncoder();
    const thinkFilter = createThinkFilter();
    const textFilter = createTextFilter();
    const quickLinks = quickLinksFor(request.message, request.language);

    const stream = new ReadableStream({
      async start(controller) {
        let sentAnything = false;
        const send = (text: string) => {
          if (!text) return;
          sentAnything = true;
          controller.enqueue(encoder.encode(text));
        };

        try {
          for await (const chunk of completion) {
            send(
              textFilter.process(
                thinkFilter.process(chunk.choices[0]?.delta?.content ?? ""),
              ),
            );
          }

          // Order matters: the think filter's tail still has to be cleaned.
          send(textFilter.process(thinkFilter.flush()));
          send(textFilter.flush());
          // Chips are chosen from the question, not by the model, and only
          // ride along on an answer that actually arrived.
          if (sentAnything) send(quickLinks);
        } catch {
          // Client abort or mid-stream upstream failure — close what we have;
          // the client treats a truncated body as a stopped answer.
        }
        controller.close();
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    if (error instanceof OpenAI.RateLimitError) {
      return Response.json({ error: "rate_limited" }, { status: 429 });
    }

    /* eslint-disable no-console */
    if (error instanceof OpenAI.APIError) {
      // 404/410 here means QA_MODEL was retired or is not enabled for this
      // account — the failure is upstream, not a bug in this route.
      console.error(
        `[qa] NIM error ${error.status} for model ${QA_MODEL}: ${error.message}`,
      );

      if (
        typeof error.status === "number" &&
        (error.status >= 500 || error.status === 404 || error.status === 410)
      ) {
        return Response.json({ error: "upstream" }, { status: 502 });
      }
    } else if (error instanceof OpenAI.APIConnectionError) {
      console.error("[qa] NIM connection error", error);

      return Response.json({ error: "upstream" }, { status: 502 });
    } else {
      console.error("[qa] unexpected error", error);
    }

    return Response.json({ error: "unknown" }, { status: 500 });
  }
}
