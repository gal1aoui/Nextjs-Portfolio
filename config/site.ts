import type { AppLanguage } from "@/i18n/settings";

export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  url: "https://achref-gallaoui.me",
  author: "Achref Gallaoui",
  yearsOfExperience: 5,
  // The English "Resume" and the French "CV" are two separate documents, not
  // one file with two names, so each locale gets its own PDF in /public. The
  // filename doubles as the download filename.
  resumeFileByLanguage: {
    en: "Achref_Gallaoui_Resume.pdf",
    fr: "Gallaoui_Achref_CV.pdf",
  } as Record<AppLanguage, string>,
  links: {
    linkedin: "https://www.linkedin.com/in/ashraf-gallaoui/",
    github: "https://github.com/gal1aoui",
    medium: "https://medium.com/@aga1laoui",
  },
};

export function getResumeFileName(language: AppLanguage): string {
  return (
    siteConfig.resumeFileByLanguage[language] ??
    siteConfig.resumeFileByLanguage.en
  );
}

export function getResumeHref(language: AppLanguage): string {
  return `/${getResumeFileName(language)}`;
}
