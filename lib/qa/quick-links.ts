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
    token: "[[pricing]]",
    patterns: {
      en: /\b(price\w*|pricing|cost\w*|budget\w*|quote\w*|estimat\w*|rates?|fees?|how much|packages?|plans?|pay\w*)\b/i,
      fr: /\b(prix|tarif\w*|co[uû]t\w*|budget\w*|devis|estim\w*|combien|formules?|forfait\w*|pa(?:ie|y)\w*|factur\w*)/i,
    },
  },
  {
    token: "[[services]]",
    patterns: {
      en: /\b(services?|offer\w*|do you do|can you (?:build|make|help|do)|maintenance|maintain|seo|devops|hosting|mobile apps?|desktop apps?|ai agents?|chatbots?|design)\b/i,
      fr: /\b(services?|propos\w*|offre\w*|maintenance|maintenir|seo|r[ée]f[ée]rencement|devops|h[ée]bergement|applications? mobiles?|applications? desktop|agents? ia|chatbots?|design)/i,
    },
  },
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
      en: /\b(contact|reach|hire|hiring|email|e-mail|get in touch|available|availability|start|call|meeting|work with you|whatsapp|phone|telephone)\b/i,
      fr: /\b(contact\w*|joindre|e-?mail|courriel|disponib\w*|commencer|d[ée]marrer|appel|rendez-vous|travailler avec vous|whatsapp|t[ée]l[ée]phone|num[ée]ro)/i,
    },
  },
];

const MAX_TOKENS = 2;

/** The direct channels that travel with the contact form. */
const CONTACT_TOKENS = ["[[contact]]", "[[whatsapp]]", "[[linkedin]]"];

/** Tokens the model may emit; stripped from its output before ours are added. */
export const QUICK_LINK_TOKEN_PATTERN =
  /\[\[(?:resume|linkedin|whatsapp|contact|services|pricing|projects|blogs|skills)\]\]/g;

/**
 * Up to two topics for a question. "contact" brings WhatsApp and LinkedIn
 * with it, so a contact question gets up to three chips.
 */
export function quickLinksFor(message: string, language: AppLanguage): string {
  const matched: string[] = [];

  for (const rule of RULES) {
    if (!rule.patterns[language].test(message)) continue;

    matched.push(rule.token);

    if (matched.length >= MAX_TOKENS) break;
  }

  const tokens = matched
    .flatMap((token) => (token === "[[contact]]" ? CONTACT_TOKENS : [token]))
    .slice(0, CONTACT_TOKENS.length);

  return tokens.length > 0 ? `\n\n${tokens.join(" ")}` : "";
}
