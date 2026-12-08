import { Metadata } from "next";
import { notFound } from "next/navigation";

import JsonLd from "@/components/json-ld";
import type { FaqEntry } from "@/components/services/faq-list";
import ServicesPage from "@/components/services/services-page";
import { serviceIds } from "@/config/pricing";
import {
  buildLanguageAlternates,
  getAbsoluteLocalizedUrl,
} from "@/i18n/routing";
import { getTranslator } from "@/i18n/server";
import { isLanguage } from "@/i18n/settings";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  servicesJsonLd,
} from "@/lib/seo/structured-data";

type ServicesRouteProps = {
  params: Promise<{ lng: string }>;
};

export async function generateMetadata({
  params,
}: ServicesRouteProps): Promise<Metadata> {
  const { lng } = await params;

  if (!isLanguage(lng)) {
    return {};
  }

  const { t } = await getTranslator(lng, "seo");
  const title = t("seo:pages.services.title") as string;
  const description = t("seo:pages.services.description") as string;

  return {
    title,
    description,
    keywords: t("seo:pages.services.keywords", {
      returnObjects: true,
    }) as string[],
    alternates: buildLanguageAlternates(lng, "/services"),
    openGraph: { title, description },
  };
}

export default async function ServicesRoute({ params }: ServicesRouteProps) {
  const { lng } = await params;

  if (!isLanguage(lng)) {
    notFound();
  }

  const { t } = await getTranslator(lng, ["services", "seo"]);
  const servicesUrl = getAbsoluteLocalizedUrl(lng, "/services");

  const structuredData = [
    servicesJsonLd(
      serviceIds.map((id) => ({
        name: t(`services:items.${id}.title`) as string,
        description: t(`services:items.${id}.summary`) as string,
        url: `${servicesUrl}#${id}`,
      })),
    ),
    faqJsonLd(t("services:faq.items", { returnObjects: true }) as FaqEntry[]),
    breadcrumbJsonLd(lng, [
      [t("services:nav.home") as string, "/"],
      [t("services:nav.services") as string, "/services"],
    ]),
  ];

  return (
    <>
      <JsonLd data={structuredData} />
      <ServicesPage lng={lng} />
    </>
  );
}
