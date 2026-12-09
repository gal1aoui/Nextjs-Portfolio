/**
 * Every price on the site lives here: packages, care plans, starting prices
 * per service and the estimator model. Amounts are EUR; other currencies are
 * derived with the indicative rates below and rounded to friendly figures.
 *
 * Pure data + pure functions (no React): the pricing page, the estimator and
 * the QA assistant's prompt all read it.
 */

export const currencies = ["EUR", "USD", "GBP", "CHF", "CAD", "TND"] as const;

export type Currency = (typeof currencies)[number];

/** Indicative, hand-maintained rates (1 EUR = x). Not live exchange rates. */
export const eurRates: Record<Currency, number> = {
  EUR: 1,
  USD: 1.1,
  GBP: 0.85,
  CHF: 0.95,
  CAD: 1.55,
  TND: 3.4,
};

/**
 * Local price level on top of the exchange rate. Clients in Tunisia get
 * Tunisian market prices, about half of a straight conversion; every other
 * currency is a plain conversion of the EUR price.
 */
export const localPriceLevel: Partial<Record<Currency, number>> = {
  TND: 0.5,
};

export const DAY_RATE_EUR = 245;
export const HOURLY_RATE_EUR = 32;

export function isCurrency(value: string): value is Currency {
  return (currencies as readonly string[]).includes(value);
}

/** Rounds to a figure that reads like a price, not a conversion. */
export function roundPrice(amount: number) {
  if (amount < 100) return Math.round(amount / 5) * 5;
  if (amount < 1000) return Math.round(amount / 10) * 10;
  if (amount < 10000) return Math.round(amount / 100) * 100;
  if (amount < 100000) return Math.round(amount / 500) * 500;

  return Math.round(amount / 1000) * 1000;
}

/**
 * EUR amounts are already the published figures, so they pass through as
 * they are (rounding them turned the EUR 45 hourly rate into EUR 50).
 */
export function convertFromEur(amountEur: number, currency: Currency) {
  if (currency === "EUR") return amountEur;

  return roundPrice(
    amountEur * eurRates[currency] * (localPriceLevel[currency] ?? 1),
  );
}

/** French pages show dinars as "1 800 DT", the way Tunisian sites write it. */
export function priceLocale(language: string, currency: Currency) {
  if (language === "fr") return currency === "TND" ? "fr-TN" : "fr-FR";

  return "en-US";
}

/** Formats an amount that is already in `currency` (no conversion). */
export function formatCurrencyAmount(
  amount: number,
  currency: Currency,
  locale: string,
) {
  // TND defaults to 3 decimals: without the minimum, older engines throw
  // because the maximum would sit below it.
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatPrice(
  amountEur: number,
  currency: Currency,
  locale: string,
) {
  return formatCurrencyAmount(
    convertFromEur(amountEur, currency),
    currency,
    locale,
  );
}

// --- Client region ----------------------------------------------------------

/**
 * Clients are invoiced in the currency of their region, detected from their
 * connection (Vercel's IP country). Countries not listed fall back to the
 * time zone guess below, which ends on EUR.
 */
const CURRENCY_BY_COUNTRY: Record<string, Currency> = {
  TN: "TND",
  US: "USD",
  CA: "CAD",
  GB: "GBP",
  CH: "CHF",
  LI: "CHF",
};

/** Local-price currencies, only offered to clients in their country. */
const LOCAL_CURRENCY_COUNTRY: Partial<Record<Currency, string>> = {
  TND: "TN",
};

/** True for a local price currency (TND), shown only in its own country. */
export function isLocalCurrency(currency: Currency): boolean {
  return Boolean(LOCAL_CURRENCY_COUNTRY[currency]);
}

/** Set by proxy.ts from the request's IP country, read by the price UI. */
export const COUNTRY_COOKIE = "visitor-country";

export function isCountryCode(value: string): boolean {
  return /^[A-Z]{2}$/.test(value);
}

/** The client's invoicing currency, or null when the country is unknown. */
export function currencyForCountry(country: string | null): Currency | null {
  if (!country) return null;

  return CURRENCY_BY_COUNTRY[country.toUpperCase()] ?? null;
}

/**
 * Currencies a visitor can pick: every plain conversion, plus the local
 * price currency of their own country. Local prices need the country the
 * request came from (`country` is null when unknown), never a guess from
 * the time zone or locale, so TND only ever shows to visitors in Tunisia.
 */
export function availableCurrencies(country: string | null): Currency[] {
  return currencies.filter((code) => {
    const home = LOCAL_CURRENCY_COUNTRY[code];

    return !home || country?.toUpperCase() === home;
  });
}

/**
 * Best plain-conversion guess from the visitor's time zone, else from their
 * locale. Never TND: local prices need the detected country.
 */
export function guessCurrency(timeZone: string, locale: string): Currency {
  if (/^Europe\/(London|Belfast|Guernsey|Isle_of_Man|Jersey)$/.test(timeZone)) {
    return "GBP";
  }
  if (/^Europe\/(Zurich|Busingen)$/.test(timeZone)) return "CHF";
  if (
    /^America\/(Toronto|Montreal|Vancouver|Edmonton|Winnipeg|Halifax|Regina|St_Johns|Moncton|Whitehorse|Yellowknife|Iqaluit|Glace_Bay|Goose_Bay)$/.test(
      timeZone,
    )
  ) {
    return "CAD";
  }
  if (timeZone.startsWith("America/") || timeZone.startsWith("US/")) {
    return "USD";
  }
  if (/-(CA)$/i.test(locale)) return "CAD";
  if (/-(US)$/i.test(locale)) return "USD";
  if (/-(GB)$/i.test(locale)) return "GBP";
  if (/-(CH)$/i.test(locale)) return "CHF";

  return "EUR";
}

// --- Packages -------------------------------------------------------------

export const packageIds = ["launch", "mvp", "product", "scale"] as const;

export type PackageId = (typeof packageIds)[number];

export interface PricingPackage {
  id: PackageId;
  fromEur: number;
  /** Typical delivery, in weeks. */
  weeks: [number, number];
  featured?: boolean;
  /** Priced per project after a scoping call. */
  customQuote?: boolean;
}

export const packages: PricingPackage[] = [
  { id: "launch", fromEur: 1050, weeks: [1, 3] },
  { id: "mvp", fromEur: 4200, weeks: [4, 8], featured: true },
  { id: "product", fromEur: 10500, weeks: [8, 16] },
  { id: "scale", fromEur: 21000, weeks: [12, 24], customQuote: true },
];

const packageFromEur = Object.fromEntries(
  packages.map((pack) => [pack.id, pack.fromEur]),
) as Record<PackageId, number>;

// --- Care plans -----------------------------------------------------------

export const carePlanIds = ["care", "growth", "partner"] as const;

export type CarePlanId = (typeof carePlanIds)[number];

export interface CarePlan {
  id: CarePlanId;
  monthlyEur: number;
  /** Development hours included each month. */
  hours: number;
  featured?: boolean;
}

export const carePlans: CarePlan[] = [
  { id: "care", monthlyEur: 105, hours: 2 },
  { id: "growth", monthlyEur: 315, hours: 6, featured: true },
  { id: "partner", monthlyEur: 840, hours: 20 },
];

// --- Services -------------------------------------------------------------

export const serviceIds = [
  "web",
  "mobile",
  "desktop",
  "ai",
  "devops",
  "seo",
  "video",
  "design",
  "maintenance",
] as const;

export type ServiceId = (typeof serviceIds)[number];

/** Starting price per service line ("from"), EUR. Monthly for maintenance. */
export const serviceStartingPrices: Record<ServiceId, number> = {
  web: 4200,
  mobile: 4900,
  desktop: 3500,
  ai: 2100,
  devops: 630,
  seo: 560,
  video: 280,
  design: 840,
  maintenance: 105,
};

// --- Estimator --------------------------------------------------------------

export const projectKinds = [
  "website",
  "ecommerce",
  "webapp",
  "mobile",
  "desktop",
  "ai",
] as const;

export type ProjectKind = (typeof projectKinds)[number];

export const scopes = ["small", "medium", "large"] as const;

export type Scope = (typeof scopes)[number];

export const featureIds = [
  "auth",
  "payments",
  "admin",
  "ai",
  "realtime",
  "integrations",
  "cms",
  "migration",
] as const;

export type FeatureId = (typeof featureIds)[number];

export const extraIds = ["design", "seo", "video", "devops"] as const;

export type ExtraId = (typeof extraIds)[number];

export interface EstimateInput {
  kind: ProjectKind;
  scope: Scope;
  features: FeatureId[];
  extras: ExtraId[];
  /** Total interface languages, 1 to 5. */
  languages: number;
  /** Companion apps on top of the main deliverable. */
  addMobileApp: boolean;
  addDesktopApp: boolean;
  rush: boolean;
}

/** One line of the estimate, in working days (the PDF devis lists them). */
export interface EstimateLine {
  id:
    | "base"
    | "languages"
    | "companionMobile"
    | "companionDesktop"
    | "delivery"
    | `feature.${FeatureId}`
    | `extra.${ExtraId}`;
  days: number;
}

export interface Estimate {
  days: number;
  /** The build, line by line, before the fast-track surcharge. */
  lines: EstimateLine[];
  rush: boolean;
  lowEur: number;
  highEur: number;
  weeks: [number, number];
  /** Closest package, or null when the project sits below every package. */
  packageId: PackageId | null;
  carePlanId: CarePlanId;
}

/** Working days for the smallest version of each kind of project. */
const BASE_DAYS: Record<ProjectKind, number> = {
  website: 4.15,
  ecommerce: 11,
  webapp: 14,
  mobile: 19.3,
  desktop: 13.8,
  ai: 8.3,
};

const SCOPE_FACTOR: Record<Scope, number> = {
  small: 1,
  medium: 1.8,
  large: 3,
};

const FEATURE_DAYS: Record<FeatureId, number> = {
  auth: 2.5,
  payments: 4,
  admin: 5,
  ai: 6,
  realtime: 5,
  integrations: 4,
  cms: 3,
  migration: 3,
};

/** Days per extra; "design" grows with scope, the others are flat. */
const EXTRA_DAYS: Record<ExtraId, number> = {
  design: 3,
  seo: 2.5,
  video: 1.5,
  devops: 2.5,
};

/** Scoping, QA, deployment and handover on top of the build. */
const DELIVERY_OVERHEAD = 1.15;

export const RUSH_PRICE_FACTOR = 1.25;
const RUSH_TIME_FACTOR = 0.7;
const RANGE_LOW = 0.9;
const RANGE_HIGH = 1.3;

/** Which features make sense for a kind of project (the UI hides the rest). */
export const featuresByKind: Record<ProjectKind, FeatureId[]> = {
  website: ["cms", "integrations", "ai", "payments"],
  ecommerce: ["auth", "payments", "admin", "integrations", "cms", "migration"],
  webapp: [
    "auth",
    "payments",
    "admin",
    "ai",
    "realtime",
    "integrations",
    "migration",
  ],
  mobile: ["auth", "payments", "admin", "ai", "realtime", "integrations"],
  desktop: ["auth", "payments", "ai", "realtime", "integrations", "migration"],
  ai: ["auth", "admin", "integrations", "realtime", "migration"],
};

/** Companion apps only make sense next to a product with a backend. */
export const companionAppsByKind: Record<
  ProjectKind,
  { mobile: boolean; desktop: boolean }
> = {
  website: { mobile: false, desktop: false },
  ecommerce: { mobile: true, desktop: false },
  webapp: { mobile: true, desktop: true },
  mobile: { mobile: false, desktop: false },
  desktop: { mobile: false, desktop: false },
  ai: { mobile: false, desktop: false },
};

export function estimateProject(input: EstimateInput): Estimate {
  const scope = SCOPE_FACTOR[input.scope];
  // Features grow with the product, but slower than the product itself.
  const featureScale = Math.sqrt(scope);
  const allowed = featuresByKind[input.kind];
  const companions = companionAppsByKind[input.kind];

  const lines: EstimateLine[] = [
    { id: "base", days: BASE_DAYS[input.kind] * scope },
  ];

  for (const feature of input.features) {
    if (allowed.includes(feature)) {
      lines.push({
        id: `feature.${feature}`,
        days: FEATURE_DAYS[feature] * featureScale,
      });
    }
  }

  for (const extra of input.extras) {
    lines.push({
      id: `extra.${extra}`,
      days: extra === "design" ? EXTRA_DAYS.design * scope : EXTRA_DAYS[extra],
    });
  }

  const extraLanguages = Math.min(Math.max(input.languages, 1), 5) - 1;

  if (extraLanguages > 0) {
    lines.push({
      id: "languages",
      days:
        extraLanguages * (input.kind === "website" ? 1 : 1.5) * featureScale,
    });
  }

  if (input.addMobileApp && companions.mobile) {
    lines.push({
      id: "companionMobile",
      days: BASE_DAYS.mobile * 0.6 * scope,
    });
  }
  if (input.addDesktopApp && companions.desktop) {
    lines.push({
      id: "companionDesktop",
      days: BASE_DAYS.desktop * 0.5 * scope,
    });
  }

  const buildDays = lines.reduce((sum, line) => sum + line.days, 0);
  const days = buildDays * DELIVERY_OVERHEAD;

  lines.push({ id: "delivery", days: days - buildDays });

  const priceEur = days * DAY_RATE_EUR * (input.rush ? RUSH_PRICE_FACTOR : 1);
  const timeFactor = input.rush ? RUSH_TIME_FACTOR : 1;
  const minWeeks = Math.max(1, Math.round((days / 4.5) * timeFactor));
  const maxWeeks = Math.max(minWeeks + 1, Math.ceil((days / 3.5) * timeFactor));

  // Rounded here so the package match agrees with the range on screen.
  const lowEur = roundPrice(priceEur * RANGE_LOW);
  const highEur = roundPrice(priceEur * RANGE_HIGH);
  const isSite = input.kind === "website" || input.kind === "ecommerce";
  const packageId: PackageId | null =
    lowEur >= packageFromEur.scale
      ? "scale"
      : lowEur >= packageFromEur.product
        ? "product"
        : isSite
          ? "launch"
          : lowEur >= packageFromEur.mvp
            ? "mvp"
            : null;

  const carePlanId: CarePlanId =
    days <= 12 ? "care" : days <= 60 ? "growth" : "partner";

  return {
    days: Math.round(days * 10) / 10,
    lines,
    rush: input.rush,
    lowEur,
    highEur,
    weeks: [minWeeks, maxWeeks],
    packageId,
    carePlanId,
  };
}
