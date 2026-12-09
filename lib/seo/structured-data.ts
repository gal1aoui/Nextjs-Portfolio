import type { Blog, BlogFaq } from "@/components/blogs/types";
import { currencies, isLocalCurrency } from "@/config/pricing";
import { siteConfig } from "@/config/site";
import { getAbsoluteLocalizedUrl } from "@/i18n/routing";
import type { AppLanguage } from "@/i18n/settings";

/**
 * schema.org builders shared by the layout and the pages. Pure data, no
 * React: rendered through components/json-ld.tsx.
 */

const PERSON_ID = `${siteConfig.url}/#person`;
const BUSINESS_ID = `${siteConfig.url}/#business`;
const WEBSITE_ID = `${siteConfig.url}/#website`;

/** Markets the service pages are written for, most important first. */
export const AREA_SERVED = [
  "United States",
  "Canada",
  "United Kingdom",
  "Ireland",
  "France",
  "Tunisia",
  "Switzerland",
  "Belgium",
  "Luxembourg",
  "Germany",
  "Netherlands",
  "Spain",
  "Italy",
  "Sweden",
  "Denmark",
  "Norway",
];

const KNOWS_ABOUT = [
  "Web application development",
  "SaaS development",
  "MVP development",
  "Mobile app development",
  "React Native",
  "Expo",
  "Desktop app development",
  "Tauri",
  "Electron",
  "AI agents",
  "LLM integration",
  "Retrieval-augmented generation",
  "Chatbot development",
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "NestJS",
  "PostgreSQL",
  "Supabase",
  "Docker",
  "DevOps",
  "CI/CD",
  "Technical SEO",
  "Website maintenance",
];

const inLanguage = (lng: AppLanguage) => (lng === "fr" ? "fr" : "en");

export function personJsonLd(lng: AppLanguage) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: siteConfig.author,
    url: siteConfig.url,
    image: `${siteConfig.url}/avatar-profile.webp`,
    jobTitle:
      lng === "fr"
        ? "Développeur full-stack freelance, IA et mobile"
        : "Freelance full-stack, AI and mobile developer",
    worksFor: { "@id": BUSINESS_ID },
    telephone: siteConfig.phone.e164,
    knowsLanguage: ["en", "fr", "ar"],
    knowsAbout: KNOWS_ABOUT,
    sameAs: [
      siteConfig.links.linkedin,
      siteConfig.links.github,
      siteConfig.links.medium,
    ],
  };
}

export function businessJsonLd(lng: AppLanguage, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": BUSINESS_ID,
    name: siteConfig.author,
    alternateName:
      lng === "fr"
        ? "Achref Gallaoui, développement web, mobile et IA"
        : "Achref Gallaoui, web, mobile and AI development",
    url: getAbsoluteLocalizedUrl(lng, "/services"),
    logo: `${siteConfig.url}/icon.png`,
    image: `${siteConfig.url}/avatar-profile.webp`,
    description,
    founder: { "@id": PERSON_ID },
    employee: { "@id": PERSON_ID },
    address: { "@type": "PostalAddress", addressCountry: "TN" },
    areaServed: AREA_SERVED.map((name) => ({ "@type": "Country", name })),
    availableLanguage: ["English", "French", "Arabic"],
    telephone: siteConfig.phone.e164,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: siteConfig.phone.e164,
      url: siteConfig.links.whatsapp,
      availableLanguage: ["English", "French", "Arabic"],
    },
    priceRange: "€€",
    // Public to every crawler, so no local currency (TND is for Tunisia only).
    currenciesAccepted: currencies
      .filter((code) => !isLocalCurrency(code))
      .join(", "),
    knowsAbout: KNOWS_ABOUT,
    sameAs: [siteConfig.links.linkedin, siteConfig.links.github],
  };
}

export function websiteJsonLd(lng: AppLanguage) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: siteConfig.author,
    url: siteConfig.url,
    inLanguage: inLanguage(lng),
    publisher: { "@id": PERSON_ID },
  };
}

/** `items` are [label, language-less path] pairs, home first. */
export function breadcrumbJsonLd(
  lng: AppLanguage,
  items: Array<[label: string, path: string]>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: getAbsoluteLocalizedUrl(lng, path),
    })),
  };
}

export function faqJsonLd(faq: BlogFaq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: { "@type": "Answer", text: entry.answer },
    })),
  };
}

/** A served path under public/ as an absolute URL. */
export const absoluteAssetUrl = (path: string) =>
  new URL(path, siteConfig.url).toString();

/** 179 → "PT2M59S" (ISO 8601 duration). */
const isoDuration = (seconds: number) => {
  const total = Math.round(seconds);

  return `PT${Math.floor(total / 60)}M${total % 60}S`;
};

/** The post's film, for Google's video results. */
export function videoObjectJsonLd(lng: AppLanguage, blog: Blog) {
  const { video } = blog;

  if (!video) return null;

  const url = getAbsoluteLocalizedUrl(lng, `/blogs/${blog.slug}`);
  const caption = video.captions[lng];

  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": `${url}#video`,
    name: blog.videoTitle ?? blog.title,
    description: blog.videoDescription ?? blog.description ?? blog.subtitle,
    thumbnailUrl: [absoluteAssetUrl(video.poster)],
    uploadDate: video.uploadDate,
    duration: isoDuration(video.durationSeconds),
    contentUrl: absoluteAssetUrl(video.src),
    inLanguage: inLanguage(video.language),
    ...(caption
      ? {
          caption: {
            "@type": "MediaObject",
            contentUrl: absoluteAssetUrl(caption),
            encodingFormat: "text/vtt",
            inLanguage: inLanguage(lng),
          },
        }
      : {}),
    author: { "@id": PERSON_ID },
    isPartOf: { "@id": `${url}#article` },
  };
}

export function blogPostingJsonLd(lng: AppLanguage, blog: Blog) {
  const url = getAbsoluteLocalizedUrl(lng, `/blogs/${blog.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: url,
    url,
    headline: blog.title,
    description: blog.description ?? blog.subtitle,
    inLanguage: inLanguage(lng),
    datePublished: blog.publishedAt,
    dateModified: blog.updatedAt ?? blog.publishedAt,
    author: { "@id": PERSON_ID, "@type": "Person", name: blog.author },
    publisher: { "@id": PERSON_ID },
    image: blog.video
      ? absoluteAssetUrl(blog.video.poster)
      : `${getAbsoluteLocalizedUrl(lng, "/")}/opengraph-image`,
    ...(blog.video ? { video: { "@id": `${url}#video` } } : {}),
    keywords: blog.keywords?.join(", "),
    isPartOf: { "@id": WEBSITE_ID },
  };
}

interface OfferInput {
  name: string;
  description: string;
  /** Starting price in EUR. */
  minPriceEur: number;
  /** Set for recurring plans. */
  monthly?: boolean;
  url: string;
}

/** Packages and plans as an OfferCatalog from the business. */
export function offerCatalogJsonLd(name: string, offers: OfferInput[]) {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name,
    provider: { "@id": BUSINESS_ID },
    itemListElement: offers.map((offer) => ({
      "@type": "Offer",
      name: offer.name,
      description: offer.description,
      url: offer.url,
      areaServed: AREA_SERVED,
      priceSpecification: offer.monthly
        ? {
            "@type": "UnitPriceSpecification",
            price: offer.minPriceEur,
            priceCurrency: "EUR",
            unitCode: "MON",
            referenceQuantity: {
              "@type": "QuantitativeValue",
              value: 1,
              unitCode: "MON",
            },
          }
        : {
            "@type": "PriceSpecification",
            minPrice: offer.minPriceEur,
            priceCurrency: "EUR",
          },
      itemOffered: {
        "@type": "Service",
        name: offer.name,
        provider: { "@id": BUSINESS_ID },
      },
    })),
  };
}

/** A free tool on the site, such as the cost calculator. */
export function webApplicationJsonLd(
  lng: AppLanguage,
  app: { name: string; description: string; url: string },
) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: app.name,
    description: app.description,
    url: app.url,
    inLanguage: lng,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" },
    provider: { "@id": BUSINESS_ID },
  };
}

/** The service lines on /services, each as a Service from the business. */
export function servicesJsonLd(
  services: Array<{ name: string; description: string; url: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.name,
        description: service.description,
        url: service.url,
        serviceType: service.name,
        provider: { "@id": BUSINESS_ID },
        areaServed: AREA_SERVED,
      },
    })),
  };
}
