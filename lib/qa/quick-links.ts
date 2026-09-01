import type { AppLanguage } from "@/i18n/settings";

/**
 * Quick-link chips are decided here, from the visitor's question, rather than
 * by the model.
 *
 * Asking the model to emit the tokens itself was unreliable at this model
 * size: it attached five links to one answer, offered "contact" for a resume
 * question, and narrated the mechanism out loud ("using the resume token").
 * Matching the question is predictable, costs nothing, and cannot leak.
 *
 * The route strips any token the model produces on its own and appends these.
 */
const RULES: {
  token: string;
  patterns: Record<AppLanguage, RegExp>;
}[] = [
  {
    token: "[[resume]]",
    patterns: {
      en: /\b(resume|cv|curriculum)\b/i,
      fr: /\b(cv|curriculum|r[ée]sum[ée])\b/i,
    },
  },
  {
    token: "[[blogs]]",
    patterns: {
      en: /\b(blog|blogs|article|articles|post|posts|writing|write)\b/i,
      fr: /\b(blog|article|articles|billet|[ée]cri(?:t|s|ts|ture)|r[ée]dig)/i,
    },
  },
  {
    token: "[[skills]]",
    patterns: {
      en: /\b(skill|skills|stack|technolog\w*|tools?|languages?|framework\w*)\b/i,
      fr: /\b(comp[ée]tence\w*|stack|technolog\w*|outils?|langages?|framework\w*)\b/i,
    },
  },
  {
    token: "[[projects]]",
    patterns: {
      en: /\b(project|projects|portfolio|built|build|work(?:ed)? on|products?)\b/i,
      fr: /\b(projet\w*|portfolio|r[ée]alisation\w*|produit\w*|construit)\b/i,
    },
  },
  {
    token: "[[contact]]",
    patterns: {
      en: /\b(contact|reach|hire|hiring|recruit\w*|email|e-mail|get in touch|available|availability|role|position|opportunity|interview)\b/i,
      fr: /\b(contact\w*|joindre|recrut\w*|embauch\w*|e-?mail|courriel|disponib\w*|poste|entretien|opportunit[ée]s?)\b/i,
    },
  },
];

const MAX_TOKENS = 2;

/** Tokens the model may emit; stripped from its output before ours are added. */
export const QUICK_LINK_TOKEN_PATTERN =
  /\[\[(?:resume|linkedin|contact|projects|blogs|skills)\]\]/g;

/**
 * Up to two tokens for a question. "contact" always brings LinkedIn with it,
 * which fills the budget on its own.
 */
export function quickLinksFor(message: string, language: AppLanguage): string {
  const matched: string[] = [];

  for (const rule of RULES) {
    if (!rule.patterns[language].test(message)) continue;

    if (rule.token === "[[contact]]") {
      matched.push("[[contact]]", "[[linkedin]]");
    } else {
      matched.push(rule.token);
    }

    if (matched.length >= MAX_TOKENS) break;
  }

  const tokens = matched.slice(0, MAX_TOKENS);

  return tokens.length > 0 ? `\n\n${tokens.join(" ")}` : "";
}
