"use client";

import type { ReactNode } from "react";

import { usePathname } from "next/navigation";

import {
  AboutIcon,
  BlogIcon,
  CalculatorIcon,
  ExperienceIcon,
  PricingIcon,
  ProjectsIcon,
  ServicesIcon,
  SkillsIcon,
} from "@/components/icons";
import { useTranslation } from "@/i18n/client";
import { getLanguageFromPathname, localizePath } from "@/i18n/routing";

export interface ClassicNavItem {
  /** Language-less path, matched by getNavbarSelectedKey. */
  key: string;
  href: string;
  label: string;
  icon: ReactNode;
}

const NAV_ENTRIES = [
  { key: "/", labelKey: "navbar.about", Icon: AboutIcon },
  { key: "/services", labelKey: "navbar.services", Icon: ServicesIcon },
  { key: "/projects", labelKey: "navbar.projects", Icon: ProjectsIcon },
  { key: "/pricing", labelKey: "navbar.pricing", Icon: PricingIcon },
  { key: "/estimator", labelKey: "navbar.estimator", Icon: CalculatorIcon },
  { key: "/blogs", labelKey: "navbar.blogs", Icon: BlogIcon },
  { key: "/experience", labelKey: "navbar.experience", Icon: ExperienceIcon },
  { key: "/skills", labelKey: "navbar.skills", Icon: SkillsIcon },
] as const;

/** The classic pages, in navbar order (navbar, drawer and quick menu). */
export function useClassicNavItems(): ClassicNavItem[] {
  const pathname = usePathname();
  const { t } = useTranslation("common");
  const language = getLanguageFromPathname(pathname);

  return NAV_ENTRIES.map(({ key, labelKey, Icon }) => ({
    key,
    href: localizePath(language, key),
    label: t(labelKey),
    icon: <Icon className="h-5 w-5" />,
  }));
}
