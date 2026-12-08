"use client";

import { useParams } from "next/navigation";

import { getResumeFileName, siteConfig } from "@/config/site";
import { useTranslation } from "@/i18n/client";
import { fallbackLng, isLanguage } from "@/i18n/settings";
import {
  trackResumeChatLinkClicked,
  trackQaQuickLinkClicked,
} from "@/lib/analytics";

import { EditorActionIcon } from "../editor/icons";

import { type QaSection, useQaNavigation } from "./qa-navigation";

const CHIP =
  "mt-2 mr-1.5 inline-flex items-center gap-1.5 rounded-full bg-primary-100 px-3 py-1.5 text-xs font-medium text-primary-700 no-underline transition-colors hover:bg-primary-200";

function useLanguage() {
  const params = useParams<{ lng?: string }>();

  return typeof params?.lng === "string" && isLanguage(params.lng)
    ? params.lng
    : fallbackLng;
}

/** `[[resume]]` — downloads the PDF for the current locale. */
export function QaResumeLink() {
  const { t } = useTranslation("common");
  const language = useLanguage();
  const fileName = getResumeFileName(language);

  return (
    <a
      className={CHIP}
      download={fileName}
      href={`/${fileName}`}
      onClick={() => trackResumeChatLinkClicked(language)}
    >
      <EditorActionIcon size={14} type="downloadFile" />
      {t("qa.resumeDownload")}
    </a>
  );
}

/** `[[linkedin]]` — offered alongside the contact form. */
export function QaLinkedInLink() {
  const { t } = useTranslation("common");

  return (
    <a
      className={CHIP}
      href={siteConfig.links.linkedin}
      rel="noopener noreferrer"
      target="_blank"
      onClick={() => trackQaQuickLinkClicked("linkedin")}
    >
      {t("qa.quickLinks.linkedin")}
    </a>
  );
}

/**
 * `[[contact]]`, `[[services]]`, `[[pricing]]`, `[[projects]]`, `[[blogs]]`,
 * `[[skills]]`: jumps to the
 * section, however the surrounding experience gets there.
 */
export function QaSectionLink({ section }: { section: QaSection }) {
  const { t } = useTranslation("common");
  const navigate = useQaNavigation();

  if (!navigate) return null;

  return (
    <button
      className={CHIP}
      type="button"
      onClick={() => {
        trackQaQuickLinkClicked(section);
        navigate(section);
      }}
    >
      {t(`qa.quickLinks.${section}`)}
    </button>
  );
}
