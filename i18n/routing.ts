import { siteConfig } from "@/config/site";

import { fallbackLng, isLanguage, type AppLanguage } from "./settings";

/**
 * Pages whose URL is translated, by route key. Code links to the key
 * ("/estimator") and localizePath swaps in the slug people search for in
 * each language; proxy.ts redirects the other spellings to it.
 */
export const translatedSlugs: Record<string, Record<AppLanguage, string>> = {
  "/estimator": { en: "/cost-calculator", fr: "/devis-en-ligne" },
};

/** The route key for a language-less path, e.g. "/devis-en-ligne". */
export function getRouteKey(path: string) {
  for (const [key, slugs] of Object.entries(translatedSlugs)) {
    if (path === key || Object.values(slugs).includes(path)) return key;
  }

  return path;
}

export function localizePath(lng: AppLanguage, path: string) {
  // Keeps any "#hash" or "?query" after the translated slug.
  const [, base = "", suffix = ""] = path.match(/^([^?#]*)(.*)$/) ?? [];
  const translated = translatedSlugs[base]?.[lng] ?? base;
  const normalizedPath =
    translated === "/" ? "" : translated.replace(/\/+$/, "");

  return `/${lng}${normalizedPath}${suffix}`;
}

/** The path without its language prefix, as a route key (see above). */
export function getPathWithoutLanguage(pathname: string) {
  const segments = pathname.split("/");
  const maybeLanguage = segments[1];

  if (maybeLanguage && isLanguage(maybeLanguage)) {
    const remainingPath = segments.slice(2).join("/");

    return remainingPath ? getRouteKey(`/${remainingPath}`) : "/";
  }

  return pathname || "/";
}

export function getLanguageFromPathname(pathname: string): AppLanguage {
  const maybeLanguage = pathname.split("/")[1];

  if (maybeLanguage && isLanguage(maybeLanguage)) {
    return maybeLanguage;
  }

  return fallbackLng;
}

export function getNavbarSelectedKey(pathname: string) {
  const localizedPath = getPathWithoutLanguage(pathname);

  if (localizedPath === "/") return "/";
  if (localizedPath.startsWith("/skills")) return "/skills";
  if (localizedPath.startsWith("/experience")) return "/experience";
  if (localizedPath.startsWith("/projects")) return "/projects";
  if (localizedPath.startsWith("/blogs")) return "/blogs";
  if (localizedPath.startsWith("/services")) return "/services";
  if (localizedPath.startsWith("/pricing")) return "/pricing";
  if (localizedPath === "/estimator") return "/estimator";

  return localizedPath;
}

export function getAbsoluteLocalizedUrl(lng: AppLanguage, path: string) {
  return `${siteConfig.url}${localizePath(lng, path)}`;
}

/**
 * Per-page canonical + hreflang alternates for `generateMetadata`.
 * `path` is the language-less route path (e.g. "/projects").
 */
export function buildLanguageAlternates(lng: AppLanguage, path: string) {
  return {
    canonical: getAbsoluteLocalizedUrl(lng, path),
    languages: {
      en: getAbsoluteLocalizedUrl("en", path),
      fr: getAbsoluteLocalizedUrl("fr", path),
      "x-default": getAbsoluteLocalizedUrl("en", path),
    },
  };
}
