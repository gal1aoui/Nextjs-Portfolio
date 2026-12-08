"use client";

import { Logo } from "@/components/icons";
import ExperienceModeToggle from "@/components/experience-mode/experience-mode-toggle";
import { useIsAtTop } from "@/components/hooks/use-is-at-top";
import { useScrollHidden } from "@/components/hooks/use-scroll-hidden";
import LanguageSwitcher from "@/components/language-switcher";
import { QuickMenuTrigger } from "@/components/quick-menu/quick-menu";
import { ThemeSwitch } from "@/components/theme-switch";
import { useTranslation } from "@/i18n/client";

interface ModernNavProps {
  onScrollTop: () => void;
}

export default function ModernNav({ onScrollTop }: ModernNavProps) {
  const { t } = useTranslation("common");
  const isHidden = useScrollHidden(120);
  // Clear over the hero; the frosted bar comes in once the page scrolls.
  const isAtTop = useIsAtTop();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[65] flex items-center justify-between border-b px-4 py-3 transition-[opacity,background-color,border-color,backdrop-filter] duration-300 motion-reduce:transition-none sm:px-6 ${
        isAtTop
          ? "border-transparent bg-transparent"
          : "border-default-200/40 bg-background/60 backdrop-blur-md"
      } ${isHidden ? "pointer-events-none opacity-0" : "opacity-100"}`}
    >
      <button
        aria-label={t("navbar.logo")}
        className="flex items-center"
        type="button"
        onClick={onScrollTop}
      >
        <Logo />
        <span className="font-display text-lg font-bold tracking-tight">
          {t("navbar.logo")}
        </span>
      </button>

      <div className="flex items-center gap-2 sm:gap-3">
        <QuickMenuTrigger
          appearance="modern"
          className="hidden lg:inline-flex"
        />
        <ThemeSwitch />
        <LanguageSwitcher />
        <ExperienceModeToggle placement="modern-nav" />
      </div>
    </header>
  );
}
