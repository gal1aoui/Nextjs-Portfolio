"use client";

import { usePathname, useRouter } from "next/navigation";

import { useClassicNavItems } from "@/components/classic-nav-items";
import { openQaAssistant } from "@/components/contact/qa/qa-events";
import { BotIcon, PricingIcon } from "@/components/icons";
import { useTranslation } from "@/i18n/client";
import {
  getLanguageFromPathname,
  getNavbarSelectedKey,
  localizePath,
} from "@/i18n/routing";

import QuickMenu, { type QuickMenuGroup } from "./quick-menu";
import { useSharedQuickMenuItems } from "./use-shared-items";

/** The classic experience's quick menu: pages, actions, preferences, links. */
export default function ClassicQuickMenu() {
  const { t } = useTranslation("common");
  const pathname = usePathname();
  const router = useRouter();
  const language = getLanguageFromPathname(pathname);
  const selectedKey = getNavbarSelectedKey(pathname);
  const pages = useClassicNavItems();
  const shared = useSharedQuickMenuItems();

  const groups: QuickMenuGroup[] = [
    {
      id: "navigate",
      heading: t("quickMenu.groups.navigate"),
      items: pages.map((page) => ({
        id: `page-${page.key}`,
        label: page.label,
        icon: page.icon,
        isCurrent: page.key === selectedKey,
        perform: () => router.push(page.href),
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
          perform: () =>
            router.push(`${localizePath(language, "/pricing")}#estimator`),
        },
        {
          id: "ask-ai",
          label: t("quickMenu.items.askAi"),
          keywords: "assistant chat question bot ia",
          icon: <BotIcon size={16} />,
          perform: openQaAssistant,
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
