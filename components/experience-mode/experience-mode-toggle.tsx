"use client";

import { Button } from "@heroui/button";
import { Tooltip } from "@heroui/tooltip";
import { usePathname } from "next/navigation";
import { useCallback } from "react";

import { useTranslation } from "@/i18n/client";
import {
  getLanguageFromPathname,
  getPathWithoutLanguage,
  localizePath,
} from "@/i18n/routing";
import { writeExperienceModeCookie } from "@/lib/experience-mode";
import { trackExperienceModeSwitched } from "@/lib/analytics";

import { useExperienceTransition } from "./experience-transition";

/**
 * The other experience and how to get there: writes the cookie, tracks the
 * switch, then plays the transition while the route changes.
 */
export function useExperienceModeSwitch(placement: string) {
  const pathname = usePathname();
  const { t } = useTranslation("modern");
  const { navigateToExperience } = useExperienceTransition();

  const language = getLanguageFromPathname(pathname);
  const currentMode = getPathWithoutLanguage(pathname).startsWith("/modern")
    ? ("modern" as const)
    : ("classic" as const);
  const targetMode = currentMode === "modern" ? "classic" : "modern";
  const label =
    targetMode === "modern" ? t("toggle.toModern") : t("toggle.toClassic");

  const switchMode = useCallback(() => {
    // Write the cookie before navigating so the proxy's sticky-home redirect
    // agrees with the destination and can't bounce back.
    writeExperienceModeCookie(targetMode);
    trackExperienceModeSwitched(currentMode, targetMode, placement);
    navigateToExperience(
      targetMode,
      targetMode === "modern"
        ? localizePath(language, "/modern")
        : localizePath(language, "/"),
    );
  }, [currentMode, language, navigateToExperience, placement, targetMode]);

  return { currentMode, targetMode, label, switchMode };
}

interface ExperienceModeToggleProps {
  placement: "navbar" | "navbar-mobile" | "modern-nav" | "modern-footer";
  className?: string;
}

export default function ExperienceModeToggle({
  placement,
  className,
}: ExperienceModeToggleProps) {
  const { t } = useTranslation("modern");
  const { currentMode, label, switchMode } = useExperienceModeSwitch(placement);

  if (currentMode === "modern") {
    return (
      <button
        aria-label={t("toggle.ariaLabel")}
        className={`rounded-full border border-zinc-600 px-4 py-1.5 text-xs font-medium text-current transition-colors hover:border-current ${className ?? ""}`}
        type="button"
        onClick={switchMode}
      >
        {label}
      </button>
    );
  }

  return (
    <Tooltip closeDelay={1500} content={t("toggle.ariaLabel")}>
      <Button
        aria-label={t("toggle.ariaLabel")}
        className={className}
        radius="full"
        size="sm"
        variant="bordered"
        onPress={switchMode}
      >
        <span aria-hidden>✦</span>
        <span
          className={placement === "navbar" ? "hidden 2xl:inline" : undefined}
        >
          {label}
        </span>
      </Button>
    </Tooltip>
  );
}
