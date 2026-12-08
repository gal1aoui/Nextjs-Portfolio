import { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { ToastProvider } from "@heroui/toast";
import { ReactNode } from "react";

import { Providers } from "@/app/providers";
import { ExperienceTransitionProvider } from "@/components/experience-mode/experience-transition";
import JsonLd from "@/components/json-ld";
import { siteConfig } from "@/config/site";
import { getTranslator } from "@/i18n/server";
import { isLanguage, languages } from "@/i18n/settings";
import {
  businessJsonLd,
  personJsonLd,
  websiteJsonLd,
} from "@/lib/seo/structured-data";
import { ModalProvider } from "@/providers/modal-provider";

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{
    lng: string;
  }>;
};

export async function generateStaticParams() {
  return languages.map((lng) => ({ lng }));
}

export async function generateMetadata({
  params,
}: LocaleLayoutProps): Promise<Metadata> {
  const { lng } = await params;

  if (!isLanguage(lng)) {
    return {};
  }

  const { t } = await getTranslator(lng, "seo");
  const title = t("seo:siteTitle") as string;
  const description = t("seo:siteDescription") as string;
  const keywords = t("seo:keywords", { returnObjects: true }) as string[];

  // Site-wide defaults only — canonical/alternates and per-page titles are
  // owned by each page's generateMetadata.
  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: title,
      template: `%s | ${siteConfig.author}`,
    },
    description,
    keywords,
    authors: [{ name: siteConfig.author }],
    creator: siteConfig.author,
    icons: {
      icon: [
        { url: "/icon.png", type: "image/png", sizes: "512x512" },
        {
          url: "/favicon.ico",
          type: "image/x-icon",
          sizes: "16x16 32x32 48x48 64x64 96x96",
        },
      ],
      shortcut: "/favicon.ico",
      apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
    },
    openGraph: {
      type: "website",
      locale: lng === "fr" ? "fr_FR" : "en_US",
      title,
      description,
      siteName: title,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
};

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { lng } = await params;

  if (!isLanguage(lng)) {
    notFound();
  }

  const { t } = await getTranslator(lng, "seo");
  const structuredData = [
    personJsonLd(lng),
    businessJsonLd(lng, t("seo:siteDescription") as string),
    websiteJsonLd(lng),
  ];

  return (
    <>
      <JsonLd data={structuredData} />
      <Providers themeProps={{ attribute: "class", defaultTheme: "dark" }}>
        <ModalProvider>
          <ExperienceTransitionProvider>
            {children}
          </ExperienceTransitionProvider>
        </ModalProvider>
        <ToastProvider />
      </Providers>
    </>
  );
}
