import { Metadata } from "next";
import { notFound } from "next/navigation";

import JsonLd from "@/components/json-ld";
import PricingPage from "@/components/pricing/pricing-page";
import type { FaqEntry } from "@/components/services/faq-list";
import { carePlans, packages } from "@/config/pricing";
import {
  buildLanguageAlternates,
  getAbsoluteLocalizedUrl,
} from "@/i18n/routing";
import { getTranslator } from "@/i18n/server";
import { isLanguage } from "@/i18n/settings";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  offerCatalogJsonLd,
} from "@/lib/seo/structured-data";

type PricingRouteProps = {
  params: Promise<{ lng: string }>;
};

export async function generateMetadata({
  params,
}: PricingRouteProps): Promise<Metadata> {
  const { lng } = await params;

  if (!isLanguage(lng)) {
    return {};
  }

  const { t } = await getTranslator(lng, "seo");
  const title = t("seo:pages.pricing.title") as string;
  const description = t("seo:pages.pricing.description") as string;

  return {
    title,
    description,
    keywords: t("seo:pages.pricing.keywords", {
      returnObjects: true,
    }) as string[],
    alternates: buildLanguageAlternates(lng, "/pricing"),
    openGraph: { title, description },
  };
}

export default async function PricingRoute({ params }: PricingRouteProps) {
  const { lng } = await params;

  if (!isLanguage(lng)) {
    notFound();
  }

  const { t } = await getTranslator(lng, "services");
  const pricingUrl = getAbsoluteLocalizedUrl(lng, "/pricing");

  const structuredData = [
    offerCatalogJsonLd(t("pricing.title") as string, [
      ...packages.map((pack) => ({
        name: t(`packages.${pack.id}.name`) as string,
        description: t(`packages.${pack.id}.tagline`) as string,
        minPriceEur: pack.fromEur,
        url: `${pricingUrl}#packages`,
      })),
      ...carePlans.map((plan) => ({
        name: t(`care.${plan.id}.name`) as string,
        description: t(`care.${plan.id}.tagline`) as string,
        minPriceEur: plan.monthlyEur,
        monthly: true,
        url: `${pricingUrl}#care-plans`,
      })),
    ]),
    faqJsonLd(t("pricingFaq.items", { returnObjects: true }) as FaqEntry[]),
    breadcrumbJsonLd(lng, [
      [t("nav.home") as string, "/"],
      [t("nav.pricing") as string, "/pricing"],
    ]),
  ];

  return (
    <>
      <JsonLd data={structuredData} />
      <PricingPage lng={lng} />
    </>
  );
}
