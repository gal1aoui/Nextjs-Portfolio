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
  currencies,
  formatPrice,
  guessCurrency,
  isCurrency,
  priceLocale,
  type Currency,
} from "@/config/pricing";
import { useTranslation } from "@/i18n/client";
import { trackPricingCurrencyChanged } from "@/lib/analytics";

const STORAGE_KEY = "pricing-currency";

interface CurrencyContextValue {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
}

const CurrencyContext = createContext<CurrencyContextValue>({
  currency: "EUR",
  setCurrency: () => {},
});

/**
 * Prices render in EUR on the server, then switch to the visitor's saved or
 * guessed currency (time zone, then browser locale) after hydration.
 */
export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>("EUR");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);

      if (saved && isCurrency(saved)) {
        setCurrencyState(saved);

        return;
      }

      const { timeZone } = Intl.DateTimeFormat().resolvedOptions();

      setCurrencyState(guessCurrency(timeZone ?? "", navigator.language));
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
    () => ({ currency, setCurrency }),
    [currency, setCurrency],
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

/** Formats EUR amounts in the selected currency for the page language. */
export function usePriceFormatter() {
  const { currency } = useCurrency();
  const params = useParams<{ lng?: string }>();
  const locale = priceLocale(params?.lng ?? "en", currency);

  return useCallback(
    (amountEur: number) => formatPrice(amountEur, currency, locale),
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
  const { currency, setCurrency } = useCurrency();

  return (
    <div
      aria-label={t("common.currency")}
      className={`inline-flex flex-wrap items-center gap-1 rounded-full border border-default-200 bg-default-50/60 p-1 ${className}`}
      role="group"
    >
      {currencies.map((code) => {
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
