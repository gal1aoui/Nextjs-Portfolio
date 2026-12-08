"use client";

import type { ReactNode } from "react";

import {
  AboutIcon,
  BlogIcon,
  BotIcon,
  ExperienceIcon,
  HomeIcon,
  PricingIcon,
  ProjectsIcon,
  SendIcon,
  SkillsIcon,
} from "@/components/icons";
import QuickMenu, {
  type QuickMenuGroup,
} from "@/components/quick-menu/quick-menu";
import { useSharedQuickMenuItems } from "@/components/quick-menu/use-shared-items";
import { useTranslation } from "@/i18n/client";

const SECTION_ICONS: Record<string, ReactNode> = {
  hero: <HomeIcon size={16} />,
  about: <AboutIcon size={16} />,
  skills: <SkillsIcon size={16} />,
  experience: <ExperienceIcon size={16} />,
  projects: <ProjectsIcon size={16} />,
  pricing: <PricingIcon size={16} />,
  blog: <BlogIcon size={16} />,
  contact: <SendIcon size={16} />,
};

interface ModernQuickMenuProps {
  sections: { id: string; label: string }[];
  activeId: string;
  onNavigate: (id: string) => void;
  onAskAi: () => void;
}

/**
 * The modern experience's quick menu: one page, so "go to" scrolls to a
 * section instead of changing route.
 */
export default function ModernQuickMenu({
  sections,
  activeId,
  onNavigate,
  onAskAi,
}: ModernQuickMenuProps) {
  const { t } = useTranslation("common");
  const shared = useSharedQuickMenuItems();

  const groups: QuickMenuGroup[] = [
    {
      id: "navigate",
      heading: t("quickMenu.groups.navigate"),
      items: sections.map((section) => ({
        id: `section-${section.id}`,
        label: section.label,
        icon: SECTION_ICONS[section.id],
        isCurrent: section.id === activeId,
        perform: () => onNavigate(section.id),
      })),
    },
    {
      id: "actions",
      heading: t("quickMenu.groups.actions"),
      items: [
        shared.startProject,
        {
          id: "estimate",
          label: t("quickMenu.items.estimate"),
          keywords: "estimator price cost budget prix tarif",
          icon: <PricingIcon size={16} />,
          perform: () => onNavigate("pricing"),
        },
        {
          id: "ask-ai",
          label: t("quickMenu.items.askAi"),
          keywords: "assistant chat question bot ia",
          icon: <BotIcon size={16} />,
          perform: onAskAi,
        },
        shared.resume,
      ],
    },
    {
      id: "preferences",
      heading: t("quickMenu.groups.preferences"),
      items: shared.preferences,
    },
    { id: "links", heading: t("quickMenu.groups.links"), items: shared.links },
  ];

  return <QuickMenu groups={groups} />;
}
