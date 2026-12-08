import { Metadata } from "next";
import { notFound } from "next/navigation";

import { getBlogSummaries } from "@/components/blogs/blogs-data";
import ModernExperience from "@/components/modern/modern-experience";
import { buildLanguageAlternates } from "@/i18n/routing";
import { getTranslator } from "@/i18n/server";
import { isLanguage } from "@/i18n/settings";
import { modernPreloaderSeenKey } from "@/lib/experience-mode";

// The preloader curtain is in the server HTML so the page never paints before
// it. This runs before that markup is parsed: when the curtain already played
// this session (or motion is reduced) it hides it before first paint, and it
// lifts the curtain if React has not taken over after a few seconds.
const preloaderBootScript = `(function(){var d=document.documentElement;try{if(sessionStorage.getItem("${modernPreloaderSeenKey}")==="1"||matchMedia("(prefers-reduced-motion: reduce)").matches){d.setAttribute("data-preloader-skip","");return}d.removeAttribute("data-preloader-skip");setTimeout(function(){if(!d.hasAttribute("data-preloader-hydrated"))d.setAttribute("data-preloader-skip","")},7000)}catch(e){d.setAttribute("data-preloader-skip","")}})();`;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lng: string }>;
}): Promise<Metadata> {
  const { lng } = await params;

  if (!isLanguage(lng)) {
    return {};
  }

  const { t } = await getTranslator(lng, "modern");

  return {
    title: t("modern:seo.title") as string,
    description: t("modern:seo.description") as string,
    alternates: buildLanguageAlternates(lng, "/modern"),
  };
}

export default async function ModernRoute({
  params,
}: {
  params: Promise<{ lng: string }>;
}) {
  const { lng } = await params;

  if (!isLanguage(lng)) {
    notFound();
  }

  // Keyed by language so GSAP SplitText re-splits translated copy on switch.
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: preloaderBootScript }} />
      <noscript>
        <style>{"[data-preloader]{display:none}"}</style>
      </noscript>
      <ModernExperience key={lng} blogs={getBlogSummaries(lng)} lng={lng} />
    </>
  );
}
