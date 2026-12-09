"use client";

import { useEffect } from "react";
import { Calendar } from "@heroui/calendar";
import { TimeInput } from "@heroui/date-input";
import {
  isWeekend,
  DateValue,
  Time,
  today,
  getLocalTimeZone,
  getDayOfWeek,
} from "@internationalized/date";
import { useLocale } from "@react-aria/i18n";
import { ModalFooter } from "@heroui/modal";
import { useState } from "react";
import dynamic from "next/dynamic";

import { useTranslation } from "@/i18n/client";
import { useModal } from "@/providers/modal-provider";
import {
  trackContactFormOpened,
  trackContactFormStep,
  trackSocialLinkClicked,
} from "@/lib/analytics";
import { getWhatsAppHref, siteConfig } from "@/config/site";
import { WhatsAppIcon } from "@/components/icons";

import { Button } from "../ui/button";
import {
  ClockCircleLinearIcon,
  CompanyIcon,
  RelatedContactIcon,
  SubjectIcon,
  UserIcon,
  ViewIcon,
} from "../icons";

import ContactInput from "./components/contact-input";
import CopyInput from "./components/copy-input";
import ContactConfirmSkeleton from "./contact-confirm-skeleton";

const DynamicContactConfirmForm = dynamic(
  () => import("./contact-confirm-form"),
  {
    loading: () => <ContactConfirmSkeleton />,
    ssr: false,
  },
);

export type ContactFormType = {
  /** Preferred date and time for a first call. */
  date: DateValue | undefined;
  time: Time | null;
  name: string;
  email: string;
  subject: string;
  /** Optional: many clients are founders or individuals. */
  company: string;
  /** Plain-text lines (e.g. an estimator summary) added to the email body. */
  brief?: string;
};

/** What a "Start a project" / "Get a quote" button can pre-fill. */
export type ContactPrefill = Partial<
  Pick<ContactFormType, "subject" | "brief">
>;

type ContactFormErrors = Partial<Record<"name" | "email" | "subject", string>>;

export default function ContactForm({
  formFill,
  prefill,
}: {
  formFill?: ContactFormType;
  prefill?: ContactPrefill;
}) {
  const { openModal } = useModal();
  const { t } = useTranslation("common");

  const { locale } = useLocale();
  const isDateUnavailable = (date: DateValue) => isWeekend(date, locale);

  const getNextMonday = (date: DateValue) => {
    const daysUntilMonday =
      getDayOfWeek(date, "en-US") === 0
        ? 1 // Sunday → Monday
        : getDayOfWeek(date, "en-US") === 6
          ? 2 // Saturday → Monday
          : 0;

    return date.add({ days: daysUntilMonday });
  };

  const [form, setForm] = useState<ContactFormType>(
    formFill ?? {
      date: isWeekend(today(getLocalTimeZone()), locale)
        ? getNextMonday(today(getLocalTimeZone()))
        : today(getLocalTimeZone()),
      time: new Time(15, 0),
      name: "",
      email: "",
      subject: prefill?.subject ?? "",
      company: "",
      brief: prefill?.brief,
    },
  );

  const [errors, setErrors] = useState<ContactFormErrors>({});

  // Track form opened on mount
  useEffect(() => {
    trackContactFormOpened();
  }, []);

  const validateForm = () => {
    const newErrors: ContactFormErrors = {};
    let isValid = true;

    if (!form.name.trim()) {
      newErrors.name = t("contact.errors.nameRequired");
      isValid = false;
    }

    if (!form.email.trim()) {
      newErrors.email = t("contact.errors.emailRequired");
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = t("contact.errors.emailInvalid");
      isValid = false;
    }

    if (!form.subject.trim()) {
      newErrors.subject = t("contact.errors.subjectRequired");
      isValid = false;
    }

    setErrors(newErrors);

    return isValid;
  };

  return (
    <>
      <div className="flex flex-col gap-4 items-center">
        <CopyInput />
        <ContactInput
          icon={<CompanyIcon />}
          placeholder={t("contact.companyPlaceholder")}
          setValue={(e) =>
            setForm((prev) => {
              return {
                ...prev,
                company: e.target.value,
              };
            })
          }
          type="text"
          value={form?.company}
        />

        <div className="flex flex-col sm:flex-row gap-4 w-full">
          <Calendar
            aria-label={t("contact.calendarLabel")}
            className="flex-none mx-auto"
            firstDayOfWeek="mon"
            isDateUnavailable={isDateUnavailable}
            value={form?.date}
            onChange={(date) =>
              setForm((prev) => {
                return {
                  ...prev,
                  date: date,
                };
              })
            }
          />

          <div className="grow flex flex-col gap-4">
            <TimeInput
              defaultValue={new Time(15, 0)}
              label={t("contact.timeLabel")}
              labelPlacement="inside"
              startContent={
                <ClockCircleLinearIcon className="text-xl pointer-events-none shrink-0" />
              }
              value={form?.time}
              onChange={(time) =>
                setForm((prev) => {
                  return {
                    ...prev,
                    time,
                  };
                })
              }
            />
            <ContactInput
              errorMessage={errors.name}
              icon={<UserIcon />}
              isInvalid={!!errors.name}
              placeholder={t("contact.namePlaceholder")}
              setValue={(e) =>
                setForm((prev) => {
                  return {
                    ...prev,
                    name: e.target.value,
                  };
                })
              }
              type="text"
              value={form?.name}
            />
            <ContactInput
              errorMessage={errors.email}
              icon={<RelatedContactIcon />}
              isInvalid={!!errors.email}
              placeholder={t("contact.emailPlaceholder")}
              setValue={(e) =>
                setForm((prev) => {
                  return {
                    ...prev,
                    email: e.target.value,
                  };
                })
              }
              type="email"
              value={form?.email}
            />
            <ContactInput
              errorMessage={errors.subject}
              icon={<SubjectIcon />}
              isInvalid={!!errors.subject}
              placeholder={t("contact.subjectPlaceholder")}
              setValue={(e) =>
                setForm((prev) => {
                  return {
                    ...prev,
                    subject: e.target.value,
                  };
                })
              }
              type="text"
              value={form?.subject}
            />
          </div>
        </div>
      </div>
      <ModalFooter className="flex-wrap items-center p-0">
        <a
          className="mr-auto flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          href={getWhatsAppHref(t("whatsapp.prefill"))}
          rel="noopener noreferrer"
          target="_blank"
          onClick={() =>
            trackSocialLinkClicked("whatsapp", siteConfig.links.whatsapp)
          }
        >
          <WhatsAppIcon size={16} />
          {t("whatsapp.contactLink")}
        </a>
        <Button
          endContent={<ViewIcon />}
          size="md"
          onClick={() => {
            if (validateForm()) {
              trackContactFormStep("confirmation", true);
              openModal({
                title: t("contact.emailBodyTitle"),
                render: () => <DynamicContactConfirmForm form={form} />,
              });
            } else {
              trackContactFormStep("validation", false);
            }
          }}
        >
          {t("contact.confirm")}
        </Button>
      </ModalFooter>
    </>
  );
}
