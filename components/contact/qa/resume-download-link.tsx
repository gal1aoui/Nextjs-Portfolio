"use client";

import { useParams } from "next/navigation";

import { getResumeFileName } from "@/config/site";
import { useTranslation } from "@/i18n/client";
import { fallbackLng, isLanguage } from "@/i18n/settings";
import { trackResumeChatLinkClicked } from "@/lib/analytics";

import { EditorActionIcon } from "../editor/icons";

/**
 * The download chip the assistant drops into an answer via the `[[resume]]`
 * token. Locale-aware: /en hands over the English resume, /fr the French CV.
 */
export default function ResumeDownloadLink() {
  const { t } = useTranslation("common");
  const params = useParams<{ lng?: string }>();
  const language =
    typeof params?.lng === "string" && isLanguage(params.lng)
      ? params.lng
      : fallbackLng;
  const fileName = getResumeFileName(language);

  return (
    <a
      className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-primary-100 px-3 py-1.5 text-xs font-medium text-primary-700 no-underline transition-colors hover:bg-primary-200"
      download={fileName}
      href={`/${fileName}`}
      onClick={() => trackResumeChatLinkClicked(language)}
    >
      <EditorActionIcon size={14} type="downloadFile" />
      {t("qa.resumeDownload")}
    </a>
  );
}
