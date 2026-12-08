import NextLink from "next/link";
import { type ReactNode } from "react";

import { localizePath } from "@/i18n/routing";
import type { AppLanguage } from "@/i18n/settings";

/**
 * Renders the markdown-lite post format (see LocalizedBlogContent.content).
 * Server component: posts ship as HTML, never as a client-side parser.
 */

type Block =
  | { type: "h2" | "h3"; text: string; id: string }
  | { type: "p"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "table"; header: string[]; rows: string[][] }
  /** "> " quotes and "**Title:** text" callouts, shown as one note card. */
  | { type: "note"; title?: string; text: string; items?: string[] };

export interface BlogHeading {
  id: string;
  text: string;
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

const stripInline = (text: string) =>
  text
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1");

const LIST_ITEM = /^[-*•]\s+/;

const capitalize = (text: string) =>
  text.charAt(0).toLocaleUpperCase() + text.slice(1);

/** "Key takeaway: text" or "**Key takeaway:** text" → a title and a body. */
function splitLabel(text: string): { title?: string; text: string } {
  const match = /^(?:\*\*)?([^:*.!?[\]]{2,48}?)\s?:(?:\*\*)?\s+([\s\S]+)$/.exec(
    text,
  );

  if (!match || match[1].trim().split(/\s+/).length > 7) return { text };

  return { title: match[1].trim(), text: capitalize(match[2]) };
}

function tableCells(line: string) {
  return line
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

export function parseBlogContent(content: string): Block[] {
  const blocks: Block[] = [];
  const usedIds = new Map<string, number>();

  const pushHeading = (line: string) => {
    const type = line.startsWith("### ") ? "h3" : "h2";
    const text = line.replace(/^#{2,3}\s+/, "").trim();
    const base = slugify(stripInline(text)) || "section";
    const seen = usedIds.get(base) ?? 0;

    usedIds.set(base, seen + 1);
    blocks.push({ type, text, id: seen ? `${base}-${seen + 1}` : base });
  };

  const pushBlock = (lines: string[]) => {
    if (lines.length === 0) return;

    if (/^#{2,3}\s/.test(lines[0])) {
      pushHeading(lines[0]);
      pushBlock(lines.slice(1));

      return;
    }

    if (lines.every((line) => LIST_ITEM.test(line))) {
      blocks.push({
        type: "ul",
        items: lines.map((line) => line.replace(LIST_ITEM, "")),
      });

      return;
    }

    if (lines.every((line) => /^\d+[.)]\s+/.test(line))) {
      blocks.push({
        type: "ol",
        items: lines.map((line) => line.replace(/^\d+[.)]\s+/, "")),
      });

      return;
    }

    if (lines.length >= 2 && lines.every((line) => line.startsWith("|"))) {
      const [head, second, ...rest] = lines;
      const isSeparator = tableCells(second).every((cell) =>
        /^:?-{2,}:?$/.test(cell),
      );

      blocks.push({
        type: "table",
        header: tableCells(head),
        rows: (isSeparator ? rest : [second, ...rest]).map(tableCells),
      });

      return;
    }

    if (lines.every((line) => line.startsWith(">"))) {
      blocks.push({
        type: "note",
        ...splitLabel(lines.map((line) => line.replace(/^>\s?/, "")).join(" ")),
      });

      return;
    }

    // Legacy note format from the first post: "**Title:** text", optionally
    // followed by list items.
    const legacy = /^\*\*([^*]+?)\s?:\*\*\s*(.*)$/.exec(lines[0]);

    if (legacy) {
      const rest = lines.slice(1);
      const isList =
        rest.length > 0 && rest.every((line) => LIST_ITEM.test(line));

      blocks.push({
        type: "note",
        title: legacy[1].trim(),
        text: capitalize([legacy[2], ...(isList ? [] : rest)].join(" ").trim()),
        items: isList
          ? rest.map((line) => line.replace(LIST_ITEM, ""))
          : undefined,
      });

      return;
    }

    blocks.push({ type: "p", text: lines.join(" ") });
  };

  for (const raw of content.split(/\n\s*\n/)) {
    pushBlock(
      raw
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
    );
  }

  return blocks;
}

/** The "## " sections, for the table of contents. */
export function getBlogHeadings(content: string): BlogHeading[] {
  return parseBlogContent(content)
    .filter((block) => block.type === "h2")
    .map((block) => ({
      id: (block as { id: string }).id,
      text: stripInline((block as { text: string }).text),
    }));
}

/** Plain text for the read-aloud controls: no markup, no tables. */
export function toPlainText(content: string) {
  return parseBlogContent(content)
    .flatMap((block) => {
      switch (block.type) {
        case "h2":
        case "h3":
        case "p":
          return [stripInline(block.text)];
        case "ul":
        case "ol":
          return block.items.map(stripInline);
        case "note":
          return [block.title, block.text, ...(block.items ?? [])]
            .filter((text): text is string => Boolean(text))
            .map(stripInline);
        default:
          return [];
      }
    })
    .map((text) => (/[.!?:]$/.test(text) ? text : `${text}.`))
    .join("\n\n");
}

function BlogLink({
  href,
  lng,
  children,
}: {
  href: string;
  lng: AppLanguage;
  children: ReactNode;
}) {
  const className =
    "font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary";

  if (href.startsWith("/")) {
    return (
      <NextLink className={className} href={localizePath(lng, href)}>
        {children}
      </NextLink>
    );
  }

  if (href.startsWith("#")) {
    return (
      <a className={className} href={href}>
        {children}
      </a>
    );
  }

  return (
    <a
      className={className}
      href={href}
      rel="noopener noreferrer"
      target="_blank"
    >
      {children}
    </a>
  );
}

const INLINE_PATTERN = String.raw`\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)`;

function renderInline(text: string, lng: AppLanguage, keyPrefix = "") {
  const pattern = new RegExp(INLINE_PATTERN, "g");
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let index = 0;

  while ((match = pattern.exec(text))) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const key = `${keyPrefix}${index}`;

    if (match[1] !== undefined) {
      nodes.push(
        <strong key={key} className="font-semibold text-foreground">
          {renderInline(match[1], lng, `${key}-`)}
        </strong>,
      );
    } else {
      nodes.push(
        <BlogLink key={key} href={match[3]} lng={lng}>
          {match[2]}
        </BlogLink>,
      );
    }

    lastIndex = pattern.lastIndex;
    index += 1;
  }

  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));

  return nodes;
}

export default function BlogContent({
  content,
  lng,
}: {
  content: string;
  lng: AppLanguage;
}) {
  const blocks = parseBlogContent(content);

  return (
    <div className="max-w-none text-base leading-relaxed text-default-600 sm:text-lg">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "h2":
            return (
              <h2
                key={index}
                className="mb-4 mt-12 scroll-mt-24 text-2xl font-bold text-foreground sm:text-3xl"
                id={block.id}
              >
                {renderInline(block.text, lng)}
              </h2>
            );
          case "h3":
            return (
              <h3
                key={index}
                className="mb-3 mt-8 scroll-mt-24 text-xl font-semibold text-foreground"
                id={block.id}
              >
                {renderInline(block.text, lng)}
              </h3>
            );
          case "ul":
            return (
              <ul key={index} className="my-5 list-disc space-y-2 pl-6">
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{renderInline(item, lng)}</li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={index} className="my-5 list-decimal space-y-2 pl-6">
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{renderInline(item, lng)}</li>
                ))}
              </ol>
            );
          case "table":
            return (
              <div
                key={index}
                className="my-6 overflow-x-auto rounded-xl border border-default-200"
              >
                <table className="w-full min-w-[28rem] border-collapse text-left text-sm sm:text-base">
                  <thead className="bg-default-100 text-foreground">
                    <tr>
                      {block.header.map((cell, cellIndex) => (
                        <th
                          key={cellIndex}
                          className="px-4 py-3 font-semibold"
                          scope="col"
                        >
                          {renderInline(cell, lng)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, rowIndex) => (
                      <tr
                        key={rowIndex}
                        className="border-t border-default-200 align-top"
                      >
                        {row.map((cell, cellIndex) => (
                          <td key={cellIndex} className="px-4 py-3">
                            {renderInline(cell, lng)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "note":
            // Calendar-event style: tinted card, inset accent bar, bold title
            // line over a muted body.
            return (
              <div
                key={index}
                className="my-6 flex gap-3 rounded-lg bg-primary/10 p-3 dark:bg-primary/20 sm:gap-4 sm:p-4"
                role="note"
              >
                <span
                  aria-hidden
                  className="w-1 shrink-0 rounded-full bg-primary"
                />
                <div className="min-w-0 py-0.5 text-[0.95rem] leading-relaxed sm:text-base">
                  {block.title ? (
                    <p className="font-semibold leading-snug text-foreground">
                      {block.title}
                    </p>
                  ) : null}
                  {block.text ? (
                    <p
                      className={
                        block.title
                          ? "mt-1 text-default-600"
                          : "font-medium text-foreground"
                      }
                    >
                      {renderInline(block.text, lng)}
                    </p>
                  ) : null}
                  {block.items?.length ? (
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-default-600">
                      {block.items.map((item, itemIndex) => (
                        <li key={itemIndex}>{renderInline(item, lng)}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            );
          default:
            return (
              <p key={index} className="mb-5">
                {renderInline(block.text, lng)}
              </p>
            );
        }
      })}
    </div>
  );
}
