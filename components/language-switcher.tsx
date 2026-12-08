"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback } from "react";

import { Button } from "@/components/ui/button";
import {
  getLanguageFromPathname,
  getPathWithoutLanguage,
  localizePath,
} from "@/i18n/routing";
import { useTranslation } from "@/i18n/client";
import { cookieName, type AppLanguage } from "@/i18n/settings";
import { trackLanguageChange } from "@/lib/analytics";

/**
 * Pages whose URL differs per language (blog slugs) declare it in their
 * hreflang alternates; prefer that over swapping the language prefix.
 */
function getAlternatePath(language: AppLanguage) {
  const link = document.querySelector<HTMLLinkElement>(
    `link[rel="alternate"][hreflang="${language}"]`,
  );

  if (!link?.href) return null;

  const url = new URL(link.href);

  return `${url.pathname}${window.location.search}${window.location.hash}`;
}

/** The other language and how to switch to it (header button, quick menu). */
export function useSwitchLanguage() {
  const pathname = usePathname();
  const router = useRouter();
  const currentLanguage = getLanguageFromPathname(pathname);
  const currentPath = getPathWithoutLanguage(pathname);
  const nextLanguage: AppLanguage = currentLanguage === "en" ? "fr" : "en";

  const switchLanguage = useCallback(() => {
    trackLanguageChange(nextLanguage);
    document.cookie = `${cookieName}=${nextLanguage}; path=/; max-age=31536000; samesite=lax`;
    router.replace(
      getAlternatePath(nextLanguage) ?? localizePath(nextLanguage, currentPath),
    );
  }, [currentPath, nextLanguage, router]);

  return { nextLanguage, switchLanguage };
}

export default function LanguageSwitcher() {
  const { t } = useTranslation("common");
  const { nextLanguage, switchLanguage } = useSwitchLanguage();

  return (
    <Button
      aria-label={t(`language.switchTo.${nextLanguage}`)}
      className="min-w-0 px-2"
      radius="full"
      size="sm"
      variant="light"
      onPress={switchLanguage}
    >
      {t(`language.${nextLanguage}`)}
    </Button>
  );
}
