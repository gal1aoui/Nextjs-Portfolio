"use client";

import { Tooltip } from "@heroui/tooltip";
import dynamic from "next/dynamic";
import NextLink from "next/link";
import { Link } from "@heroui/link";
import { useParams } from "next/navigation";

import { useTranslation } from "@/i18n/client";
import { localizePath } from "@/i18n/routing";
import { fallbackLng, isLanguage } from "@/i18n/settings";
import { useModal } from "@/providers/modal-provider";
import {
  trackProjectInquiryStarted,
  trackSocialLinkClicked,
} from "@/lib/analytics";
import { getWhatsAppHref, siteConfig } from "@/config/site";

import {
  GithubIcon,
  LinkedInIcon,
  MediumIcon,
  PricingIcon,
  RelatedContactIcon,
  WhatsAppIcon,
} from "./icons";
import { Button } from "./ui/button";
import ContactFormSkeleton from "./contact/contact-form-skeleton";
import { RandomizedTextEffect } from "./randomized-text";
import Roles from "./roles";
import Bio from "./bio";

const DynamicContactForm = dynamic(() => import("./contact/contact-form"), {
  loading: () => <ContactFormSkeleton />,
  ssr: false,
});

export default function Introduction() {
  const { openModal } = useModal();
  const { t } = useTranslation("home");
  const { t: tCommon } = useTranslation("common");
  const params = useParams<{ lng?: string }>();
  const lng = params?.lng && isLanguage(params.lng) ? params.lng : fallbackLng;

  return (
    <div className="flex flex-col w-fit text-center md:text-start p-4">
      <h1 className="text-4xl md:text-6xl">{t("intro.greeting")}</h1>
      <h2 className="text-6xl md:text-8xl font-bold">
        <RandomizedTextEffect text={t("intro.name")} />
      </h2>

      <Roles />
      <Bio />
      <div className="flex flex-col md:flex-row mx-auto md:mx-0 gap-12 my-6 justify-between">
        {/* Wraps on phones: side by side with gap-12 the two buttons are
            wider than a 390px screen and pushed the whole page sideways. */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-12">
          <Tooltip closeDelay={2000} content={t("intro.contactTooltip")}>
            <Button
              endContent={<RelatedContactIcon size={18} />}
              radius="full"
              size="md"
              onClick={() => {
                trackProjectInquiryStarted("home_hero");
                openModal({
                  title: t("intro.contact"),
                  render: () => <DynamicContactForm />,
                });
              }}
            >
              {t("intro.contact")}
            </Button>
          </Tooltip>
          <Tooltip closeDelay={2000} content={t("intro.estimateTooltip")}>
            <Button
              as={NextLink}
              endContent={<PricingIcon size={18} />}
              href={localizePath(lng, "/estimator")}
              size="md"
            >
              {t("intro.estimate")}
            </Button>
          </Tooltip>
        </div>

        <div
          data-floating-avoid
          className="flex gap-12 items-center mx-auto md:mx-0 mb-4"
        >
          <Tooltip content={t("intro.social.linkedin")} placement="top">
            <Link
              isExternal
              aria-label={t("intro.social.linkedin")}
              color="foreground"
              href={siteConfig.links.linkedin}
              onClick={() =>
                trackSocialLinkClicked("linkedin", siteConfig.links.linkedin)
              }
            >
              <LinkedInIcon size={40} />
            </Link>
          </Tooltip>

          <Tooltip content={t("intro.social.github")} placement="top">
            <Link
              isExternal
              aria-label={t("intro.social.github")}
              color="foreground"
              href={siteConfig.links.github}
              onClick={() =>
                trackSocialLinkClicked("github", siteConfig.links.github)
              }
            >
              <GithubIcon size={48} />
            </Link>
          </Tooltip>
          <Tooltip content={t("intro.social.medium")} placement="top">
            <Link
              isExternal
              aria-label={t("intro.social.medium")}
              color="foreground"
              href={siteConfig.links.medium}
              onClick={() =>
                trackSocialLinkClicked("medium", siteConfig.links.medium)
              }
            >
              <MediumIcon size={42} />
            </Link>
          </Tooltip>
          <Tooltip
            content={`${t("intro.social.whatsapp")} ${siteConfig.phone.display}`}
            placement="top"
          >
            <Link
              isExternal
              aria-label={`${t("intro.social.whatsapp")} ${siteConfig.phone.display}`}
              color="foreground"
              href={getWhatsAppHref(tCommon("whatsapp.prefill"))}
              onClick={() =>
                trackSocialLinkClicked("whatsapp", siteConfig.links.whatsapp)
              }
            >
              <WhatsAppIcon size={40} />
            </Link>
          </Tooltip>
        </div>
      </div>
    </div>
  );
}
