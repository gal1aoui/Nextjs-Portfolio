"use client";

import dynamic from "next/dynamic";
import { useTheme } from "next-themes";

import { useOpenProjectForm } from "@/components/contact/start-project-button";
import { useExperienceModeSwitch } from "@/components/experience-mode/experience-mode-toggle";
import {
  CopyIcon,
  GithubIcon,
  GlobeIcon,
  LinkedInIcon,
  MediumIcon,
  MoonFilledIcon,
  RelatedResumeIcon,
  SendIcon,
  SunFilledIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { useSwitchLanguage } from "@/components/language-switcher";
import PdfRendererSkeleton from "@/components/pdf-renderer-skeleton";
import { getWhatsAppHref, siteConfig } from "@/config/site";
import { useTranslation } from "@/i18n/client";
import { trackSocialLinkClicked, trackThemeToggle } from "@/lib/analytics";
import { useModal } from "@/providers/modal-provider";

import { copyWithToast, type QuickMenuItem } from "./quick-menu";

const DynamicPdfViewer = dynamic(() => import("@/components/pdf-renderer"), {
  loading: () => <PdfRendererSkeleton />,
  ssr: false,
});

const openExternal = (platform: string, url: string) => {
  // Tracked without any prefilled message.
  trackSocialLinkClicked(platform, url.split("?")[0]);
  window.open(url, "_blank", "noopener,noreferrer");
};

/** Entries both experiences offer, whatever their navigation looks like. */
export function useSharedQuickMenuItems() {
  const { t } = useTranslation("common");
  const { openModal } = useModal();
  const openProjectForm = useOpenProjectForm();
  const { nextLanguage, switchLanguage } = useSwitchLanguage();
  const { resolvedTheme, setTheme } = useTheme();
  const experience = useExperienceModeSwitch("quick-menu");

  const isDark = resolvedTheme !== "light";

  const startProject: QuickMenuItem = {
    id: "start-project",
    label: t("quickMenu.items.startProject"),
    keywords: "contact hire quote email devis embaucher",
    icon: <SendIcon size={16} />,
    perform: () => openProjectForm("quick-menu"),
  };

  // The viewer picks the locale's PDF (English resume or French CV).
  const resume: QuickMenuItem = {
    id: "resume",
    label: t("quickMenu.items.resume"),
    keywords: "cv resume pdf",
    icon: <RelatedResumeIcon size={16} />,
    perform: () => openModal({ render: () => <DynamicPdfViewer /> }),
  };

  const preferences: QuickMenuItem[] = [
    {
      id: "language",
      label: t(`language.switchTo.${nextLanguage}`),
      hint: t(`language.${nextLanguage}`),
      keywords: "language langue english anglais francais french",
      icon: <GlobeIcon size={16} />,
      perform: switchLanguage,
    },
    {
      id: "theme",
      label: isDark
        ? t("quickMenu.items.themeLight")
        : t("quickMenu.items.themeDark"),
      keywords: "theme dark light mode sombre clair",
      icon: isDark ? <SunFilledIcon size={16} /> : <MoonFilledIcon size={16} />,
      perform: () => {
        const next = isDark ? "light" : "dark";

        trackThemeToggle(next);
        setTheme(next);
      },
    },
    {
      id: "experience",
      label:
        experience.targetMode === "modern"
          ? t("quickMenu.items.toModern")
          : t("quickMenu.items.toClassic"),
      keywords: "experience classic classique modern moderne mode",
      icon: <span>✦</span>,
      perform: experience.switchMode,
    },
  ];

  const links: QuickMenuItem[] = [
    {
      id: "github",
      label: "GitHub",
      hint: "↗",
      keywords: "code repositories",
      icon: <GithubIcon size={16} />,
      perform: () => openExternal("github", siteConfig.links.github),
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      hint: "↗",
      icon: <LinkedInIcon size={16} />,
      perform: () => openExternal("linkedin", siteConfig.links.linkedin),
    },
    {
      id: "whatsapp",
      label: `WhatsApp ${siteConfig.phone.display}`,
      hint: "↗",
      keywords: "message chat contact phone téléphone numéro number",
      icon: <WhatsAppIcon size={16} />,
      perform: () =>
        openExternal("whatsapp", getWhatsAppHref(t("whatsapp.prefill"))),
    },
    {
      id: "medium",
      label: "Medium",
      hint: "↗",
      keywords: "articles blog",
      icon: <MediumIcon size={16} />,
      perform: () => openExternal("medium", siteConfig.links.medium),
    },
    {
      id: "copy-link",
      label: t("quickMenu.items.copyLink"),
      keywords: "share partager url",
      icon: <CopyIcon size={16} />,
      perform: () =>
        void copyWithToast(
          window.location.href,
          t("quickMenu.items.copied"),
          t("quickMenu.items.copyFailed"),
        ),
    },
  ];

  return { startProject, resume, preferences, links };
}
