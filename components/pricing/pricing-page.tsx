import NextLink from "next/link";

import StartProjectButton from "@/components/contact/start-project-button";
import CheckIcon from "@/components/services/check-icon";
import FaqList, { type FaqEntry } from "@/components/services/faq-list";
import ServiceIcon from "@/components/services/service-icon";
import { primaryCta, secondaryCta } from "@/components/ui/cta-classes";
import {
  DAY_RATE_EUR,
  HOURLY_RATE_EUR,
  carePlans,
  packages,
  serviceIds,
  serviceStartingPrices,
} from "@/config/pricing";
import { localizePath } from "@/i18n/routing";
import { getTranslator } from "@/i18n/server";
import type { AppLanguage } from "@/i18n/settings";

import { CurrencyProvider, CurrencySwitcher, Price } from "./currency";
import Estimator from "./estimator";

export default async function PricingPage({ lng }: { lng: AppLanguage }) {
  const { t } = await getTranslator(lng, "services");
  const faq = t("pricingFaq.items", { returnObjects: true }) as FaqEntry[];

  return (
    <CurrencyProvider>
      <div className="container mx-auto max-w-6xl px-4 py-10 sm:py-14">
        <header className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            {t("pricing.eyebrow")}
          </p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight sm:text-5xl">
            {t("pricing.title")}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-default-600 sm:text-xl">
            {t("pricing.subtitle")}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a className={primaryCta} href="#estimator">
              {t("hero.primaryCta")}
            </a>
            <CurrencySwitcher />
          </div>
        </header>

        <section
          aria-labelledby="packages-title"
          className="mt-16 scroll-mt-24 sm:mt-20"
          id="packages"
        >
          <h2 className="text-3xl font-bold" id="packages-title">
            {t("pricing.packagesTitle")}
          </h2>
          <p className="mt-2 max-w-3xl text-default-600">
            {t("pricing.packagesSubtitle")}
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {packages.map((pack) => {
              const packName = t(`packages.${pack.id}.name`);
              const includes = t(`packages.${pack.id}.includes`, {
                returnObjects: true,
              }) as string[];

              return (
                <article
                  key={pack.id}
                  className={`relative flex flex-col rounded-3xl border p-6 ${
                    pack.featured
                      ? "border-primary bg-primary/5 shadow-lg shadow-primary/10"
                      : "border-default-200 bg-default-50/40"
                  }`}
                >
                  {pack.featured ? (
                    <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                      {t("pricing.popular")}
                    </span>
                  ) : null}
                  <h3 className="text-xl font-bold">{packName}</h3>
                  <p className="mt-1 min-h-10 text-sm text-default-500">
                    {t(`packages.${pack.id}.tagline`)}
                  </p>
                  <p className="mt-5 text-sm text-default-500">
                    {t("common.from")}
                  </p>
                  <Price
                    className="text-3xl font-extrabold"
                    eur={pack.fromEur}
                  />
                  <p className="mt-1 text-sm text-default-500">
                    {pack.customQuote
                      ? t("common.customQuote")
                      : t("common.weeks", {
                          min: pack.weeks[0],
                          max: pack.weeks[1],
                        })}
                  </p>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-default-400">
                    {t("pricing.forLabel")}
                  </p>
                  <p className="mt-1 text-sm">{t(`packages.${pack.id}.for`)}</p>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-default-400">
                    {t("pricing.includes")}
                  </p>
                  <ul className="mt-2 space-y-2 text-sm text-default-600">
                    {includes.map((item) => (
                      <li key={item} className="flex gap-2">
                        <CheckIcon />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-6">
                    <StartProjectButton
                      className={`w-full ${pack.featured ? primaryCta : secondaryCta}`}
                      prefill={{
                        subject: t("pricing.quoteSubject", { name: packName }),
                      }}
                      source={`package_${pack.id}`}
                    >
                      {t("pricing.choose")}
                    </StartProjectButton>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section
          aria-labelledby="estimator-title"
          className="mt-20 scroll-mt-24"
          id="estimator"
        >
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            {t("estimator.eyebrow")}
          </p>
          <h2 className="mt-2 text-3xl font-bold" id="estimator-title">
            {t("estimator.title")}
          </h2>
          <p className="mb-8 mt-2 max-w-3xl text-default-600">
            {t("estimator.subtitle")}
          </p>
          <Estimator />
        </section>

        <section
          aria-labelledby="care-title"
          className="mt-20 scroll-mt-24"
          id="care-plans"
        >
          <h2 className="text-3xl font-bold" id="care-title">
            {t("pricing.careTitle")}
          </h2>
          <p className="mt-2 max-w-3xl text-default-600">
            {t("pricing.careSubtitle")}
          </p>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {carePlans.map((plan) => {
              const planName = t(`care.${plan.id}.name`);
              const includes = t(`care.${plan.id}.includes`, {
                returnObjects: true,
              }) as string[];

              return (
                <article
                  key={plan.id}
                  className={`relative flex flex-col rounded-3xl border p-6 ${
                    plan.featured
                      ? "border-primary bg-primary/5"
                      : "border-default-200 bg-default-50/40"
                  }`}
                >
                  {plan.featured ? (
                    <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                      {t("pricing.popular")}
                    </span>
                  ) : null}
                  <h3 className="text-xl font-bold">{planName}</h3>
                  <p className="mt-1 text-sm text-default-500">
                    {t(`care.${plan.id}.tagline`)}
                  </p>
                  <p className="mt-5">
                    <Price
                      className="text-3xl font-extrabold"
                      eur={plan.monthlyEur}
                    />{" "}
                    <span className="text-sm text-default-500">
                      {t("common.perMonth")}
                    </span>
                  </p>
                  <ul className="mt-5 space-y-2 text-sm text-default-600">
                    {includes.map((item) => (
                      <li key={item} className="flex gap-2">
                        <CheckIcon />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-6">
                    <StartProjectButton
                      className={`w-full ${plan.featured ? primaryCta : secondaryCta}`}
                      prefill={{
                        subject: t("pricing.planSubject", { name: planName }),
                      }}
                      source={`care_${plan.id}`}
                    >
                      {t("pricing.choose")}
                    </StartProjectButton>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section
          aria-labelledby="service-prices-title"
          className="mt-20 scroll-mt-24"
          id="service-prices"
        >
          <h2 className="text-3xl font-bold" id="service-prices-title">
            {t("pricing.servicesTitle")}
          </h2>
          <p className="mt-2 max-w-3xl text-default-600">
            {t("pricing.servicesSubtitle")}
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {serviceIds.map((id) => (
              <li key={id}>
                <NextLink
                  className="flex items-center gap-3 rounded-2xl border border-default-200 p-4 transition-colors hover:border-primary"
                  href={localizePath(lng, `/services#${id}`)}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <ServiceIcon className="h-5 w-5" id={id} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold leading-snug">
                      {t(`items.${id}.title`)}
                    </span>
                    <span className="block text-sm text-default-500">
                      {t("common.from")}{" "}
                      <Price
                        className="font-semibold text-foreground"
                        eur={serviceStartingPrices[id]}
                      />
                      {id === "maintenance" ? ` ${t("common.perMonth")}` : null}
                    </span>
                  </span>
                </NextLink>
              </li>
            ))}
          </ul>
          <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm">
            <div className="flex gap-2">
              <dt className="text-default-500">{t("pricing.dayRate")}</dt>
              <dd className="font-semibold">
                <Price eur={DAY_RATE_EUR} />
              </dd>
            </div>
            <div className="flex gap-2">
              <dt className="text-default-500">{t("pricing.hourlyRate")}</dt>
              <dd className="font-semibold">
                <Price eur={HOURLY_RATE_EUR} />
              </dd>
            </div>
          </dl>
          <div className="mt-6 flex gap-3 rounded-lg bg-default-100/70 p-4 text-sm text-default-600">
            <span
              aria-hidden
              className="w-1 shrink-0 rounded-full bg-default-400"
            />
            <div className="space-y-1">
              <p>{t("pricing.thirdParty")}</p>
              <p>{t("pricing.disclaimer")}</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="pricing-faq" className="mt-20">
          <h2 className="mb-6 text-3xl font-bold" id="pricing-faq">
            {t("pricingFaq.title")}
          </h2>
          <FaqList items={faq} />
        </section>

        <section className="mt-20 rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 to-secondary/10 p-8 text-center sm:p-12">
          <h2 className="text-2xl font-bold sm:text-3xl">{t("cta.title")}</h2>
          <p className="mx-auto mt-3 max-w-xl text-default-600">
            {t("cta.subtitle")}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <StartProjectButton className={primaryCta} source="pricing_cta">
              {t("cta.primary")}
            </StartProjectButton>
            <NextLink
              className={secondaryCta}
              href={localizePath(lng, "/services")}
            >
              {t("nav.services")}
            </NextLink>
          </div>
        </section>
      </div>
    </CurrencyProvider>
  );
}
