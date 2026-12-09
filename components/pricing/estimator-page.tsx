import type { Metadata } from "next";

import NextLink from "next/link";
import { notFound } from "next/navigation";

import JsonLd from "@/components/json-ld";
import FaqList, { type FaqEntry } from "@/components/services/faq-list";
import { primaryCta, secondaryCta } from "@/components/ui/cta-classes";
import StartProjectButton from "@/components/contact/start-project-button";
import {
  buildLanguageAlternates,
  getAbsoluteLocalizedUrl,
  localizePath,
} from "@/i18n/routing";
import { getTranslator } from "@/i18n/server";
import { isLanguage, type AppLanguage } from "@/i18n/settings";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  webApplicationJsonLd,
} from "@/lib/seo/structured-data";

import { CurrencyProvider, CurrencySwitcher, RegionNote } from "./currency";
import Estimator from "./estimator";

/**
 * The cost calculator page. Its URL is translated (/en/cost-calculator,
 * /fr/devis-en-ligne): each slug has a route that renders this page for its
 * own language and 404s for the other (proxy.ts redirects before that).
 */

type RouteParams = { params: Promise<{ lng: string }> };

const ROUTE_KEY = "/estimator";

export async function estimatorMetadata(
  { params }: RouteParams,
  routeLanguage: AppLanguage,
): Promise<Metadata> {
  const { lng } = await params;

  if (lng !== routeLanguage) return {};

  const { t } = await getTranslator(lng, "seo");
  const title = t("seo:pages.estimator.title") as string;
  const description = t("seo:pages.estimator.description") as string;

  return {
    title,
    description,
    keywords: t("seo:pages.estimator.keywords", {
      returnObjects: true,
    }) as string[],
    alternates: buildLanguageAlternates(lng, ROUTE_KEY),
    openGraph: { title, description },
  };
}

export async function EstimatorRoute({
  params,
  routeLanguage,
}: RouteParams & { routeLanguage: AppLanguage }) {
  const { lng } = await params;

  if (!isLanguage(lng) || lng !== routeLanguage) notFound();

  return <EstimatorPage lng={lng} />;
}

async function EstimatorPage({ lng }: { lng: AppLanguage }) {
  const { t } = await getTranslator(lng, "services");
  const { t: tSeo } = await getTranslator(lng, "seo");
  const faq = t("estimatorPage.faq.items", {
    returnObjects: true,
  }) as FaqEntry[];
  const steps = t("estimatorPage.how.steps", {
    returnObjects: true,
  }) as Array<{ title: string; text: string }>;

  const structuredData = [
    webApplicationJsonLd(lng, {
      name: t("estimatorPage.title") as string,
      description: tSeo("seo:pages.estimator.description") as string,
      url: getAbsoluteLocalizedUrl(lng, ROUTE_KEY),
    }),
    faqJsonLd(faq),
    breadcrumbJsonLd(lng, [
      [t("nav.home") as string, "/"],
      [t("nav.estimator") as string, ROUTE_KEY],
    ]),
  ];

  return (
    <CurrencyProvider>
      <JsonLd data={structuredData} />
      <div className="container mx-auto max-w-6xl px-4 py-10 sm:py-14">
        <header className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            {t("estimatorPage.eyebrow")}
          </p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight sm:text-5xl">
            {t("estimatorPage.title")}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-default-600 sm:text-xl">
            {t("estimatorPage.subtitle")}
          </p>
          <CurrencySwitcher className="mt-8" />
          <RegionNote className="mt-2" />
        </header>

        <section
          aria-label={t("estimatorPage.title")}
          className="mt-10 scroll-mt-24 sm:mt-12"
          id="estimator"
        >
          <Estimator />
        </section>

        <section aria-labelledby="estimator-how" className="mt-20">
          <h2 className="text-3xl font-bold" id="estimator-how">
            {t("estimatorPage.how.title")}
          </h2>
          <ol className="mt-8 grid gap-5 sm:grid-cols-3">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="rounded-3xl border border-default-200 bg-default-50/40 p-6"
              >
                <span
                  aria-hidden
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary"
                >
                  {index + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-default-600">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="estimator-faq" className="mt-20">
          <h2 className="mb-6 text-3xl font-bold" id="estimator-faq">
            {t("estimatorPage.faq.title")}
          </h2>
          <FaqList items={faq} />
        </section>

        <section className="mt-20 rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 to-secondary/10 p-8 text-center sm:p-12">
          <h2 className="text-2xl font-bold sm:text-3xl">
            {t("estimatorPage.packages.title")}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-default-600">
            {t("estimatorPage.packages.text")}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <NextLink
              className={primaryCta}
              href={localizePath(lng, "/pricing")}
            >
              {t("estimatorPage.packages.cta")}
            </NextLink>
            <StartProjectButton
              className={secondaryCta}
              source="estimator_page"
            >
              {t("cta.primary")}
            </StartProjectButton>
          </div>
        </section>
      </div>
    </CurrencyProvider>
  );
}
