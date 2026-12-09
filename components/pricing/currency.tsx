"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useParams } from "next/navigation";

import {
  COUNTRY_COOKIE,
  availableCurrencies,
  currencyForCountry,
  formatCurrencyAmount,
  formatPrice,
  guessCurrency,
  isCountryCode,
  isCurrency,
  isLocalCurrency,
  priceLocale,
  type Currency,
} from "@/config/pricing";
import { useTranslation } from "@/i18n/client";
import { trackPricingCurrencyChanged } from "@/lib/analytics";

const STORAGE_KEY = "pricing-currency";

/** What the server renders: every plain conversion, no local prices. */
const DEFAULT_OPTIONS = availableCurrencies(null);

interface CurrencyContextValue {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  /** Currencies this visitor can pick: TND only for clients in Tunisia. */
  options: Currency[];
  /** Country detected from the connection (ISO code), null when unknown. */
  country: string | null;
  /** The currency the visitor's region is invoiced in. */
  regionCurrency: Currency;
}

const CurrencyContext = createContext<CurrencyContextValue>({
  currency: "EUR",
  setCurrency: () => {},
  options: DEFAULT_OPTIONS,
  country: null,
  regionCurrency: "EUR",
});

function readCountryCookie() {
  const match = document.cookie.match(
    new RegExp(`(?:^|; )${COUNTRY_COOKIE}=([^;]*)`),
  );
  const value = match?.[1]?.toUpperCase() ?? "";

  return isCountryCode(value) ? value : null;
}

/**
 * Prices render in EUR on the server. After hydration they switch to the
 * visitor's saved currency, else to their region's: the country Vercel
 * detects from the connection (see proxy.ts), else a guess from the time
 * zone and locale. TND is offered only when the detected country is
 * Tunisia.
 */
export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>("EUR");
  const [options, setOptions] = useState<Currency[]>(DEFAULT_OPTIONS);
  const [country, setCountry] = useState<string | null>(null);
  const [regionCurrency, setRegionCurrency] = useState<Currency>("EUR");

  useEffect(() => {
    try {
      const detectedCountry = readCountryCookie();
      const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
      const allowed = availableCurrencies(detectedCountry);
      // A detected country decides (EUR when it has no currency of its own
      // here); the time zone and locale are only a fallback without one.
      const guess = detectedCountry
        ? (currencyForCountry(detectedCountry) ?? "EUR")
        : guessCurrency(timeZone, navigator.language);
      const regional = allowed.includes(guess) ? guess : "EUR";

      setCountry(detectedCountry);
      setOptions(allowed);
      setRegionCurrency(regional);

      const saved = window.localStorage.getItem(STORAGE_KEY);

      setCurrencyState(
        saved && isCurrency(saved) && allowed.includes(saved)
          ? saved
          : regional,
      );
    } catch {
      // Storage or Intl unavailable: keep EUR.
    }
  }, []);

  const setCurrency = useCallback((next: Currency) => {
    setCurrencyState(next);
    trackPricingCurrencyChanged(next);

    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Private mode: the choice lasts for this page only.
    }
  }, []);

  const value = useMemo(
    () => ({ currency, setCurrency, options, country, regionCurrency }),
    [currency, setCurrency, options, country, regionCurrency],
  );

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}

/** The selected currency with the locale it formats in for this page. */
export function useCurrencyFormat() {
  const { currency } = useCurrency();
  const params = useParams<{ lng?: string }>();
  const language = params?.lng ?? "en";
  const locale = priceLocale(language, currency);

  return { currency, locale, language };
}

/** Formats EUR amounts in the selected currency for the page language. */
export function usePriceFormatter() {
  const { currency, locale } = useCurrencyFormat();

  return useCallback(
    (amountEur: number) => formatPrice(amountEur, currency, locale),
    [currency, locale],
  );
}

/** Formats amounts already in the selected currency (no conversion). */
export function useAmountFormatter() {
  const { currency, locale } = useCurrencyFormat();

  return useCallback(
    (amount: number) => formatCurrencyAmount(amount, currency, locale),
    [currency, locale],
  );
}

export function Price({ eur, className }: { eur: number; className?: string }) {
  const format = usePriceFormatter();

  return (
    <span suppressHydrationWarning className={className}>
      {format(eur)}
    </span>
  );
}

export function CurrencySwitcher({ className = "" }: { className?: string }) {
  const { t } = useTranslation("services");
  const { currency, setCurrency, options } = useCurrency();

  return (
    <div
      aria-label={t("common.currency")}
      className={`inline-flex flex-wrap items-center gap-1 rounded-full border border-default-200 bg-default-50/60 p-1 ${className}`}
      role="group"
    >
      {options.map((code) => {
        const active = code === currency;

        return (
          <button
            key={code}
            aria-pressed={active}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              active
                ? "bg-primary text-primary-foreground"
                : "text-default-600 hover:text-foreground"
            }`}
            type="button"
            onClick={() => setCurrency(code)}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}

/** "Your region: France. Invoiced in EUR." Hidden until a region is known. */
export function RegionNote({ className = "" }: { className?: string }) {
  const { t } = useTranslation("services");
  const { country, options, regionCurrency } = useCurrency();
  const { language } = useCurrencyFormat();
  // Local prices are only ever mentioned to the visitors who get them.
  const hasLocalPrices = options.some(isLocalCurrency);

  if (!country) return null;

  let region = country;

  try {
    region =
      new Intl.DisplayNames([language], { type: "region" }).of(country) ??
      country;
  } catch {
    // Older engines without DisplayNames: the ISO code is still readable.
  }

  return (
    <p className={`text-xs text-default-500 ${className}`}>
      {t(hasLocalPrices ? "common.regionNoteLocal" : "common.regionNote", {
        region,
        currency: regionCurrency,
      })}
    </p>
  );
}
