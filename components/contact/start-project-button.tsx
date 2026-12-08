"use client";

import type { ContactPrefill } from "./contact-form";

import dynamic from "next/dynamic";
import { useCallback, type ReactNode } from "react";

import { useTranslation } from "@/i18n/client";
import { trackProjectInquiryStarted } from "@/lib/analytics";
import { useModal } from "@/providers/modal-provider";

import ContactFormSkeleton from "./contact-form-skeleton";

const DynamicContactForm = dynamic(() => import("./contact-form"), {
  loading: () => <ContactFormSkeleton />,
  ssr: false,
});

/**
 * Opens the contact form in the shared modal, optionally pre-filled with a
 * subject and a brief. `source` is the analytics label for where the inquiry
 * started.
 */
export function useOpenProjectForm() {
  const { openModal } = useModal();
  const { t } = useTranslation("common");

  return useCallback(
    (source: string, prefill?: ContactPrefill) => {
      trackProjectInquiryStarted(source);
      openModal({
        title: t("contact.title"),
        render: () => <DynamicContactForm prefill={prefill} />,
      });
    },
    [openModal, t],
  );
}

/**
 * A button that opens the contact form, optionally pre-filled (e.g. with a
 * package name or an estimator summary).
 */
export default function StartProjectButton({
  children,
  className,
  prefill,
  source,
  onOpen,
}: {
  children: ReactNode;
  className?: string;
  prefill?: ContactPrefill | (() => ContactPrefill);
  /** Analytics label for where the inquiry started. */
  source: string;
  onOpen?: () => void;
}) {
  const openProjectForm = useOpenProjectForm();

  return (
    <button
      className={className}
      type="button"
      onClick={() => {
        const resolved = typeof prefill === "function" ? prefill() : prefill;

        onOpen?.();
        openProjectForm(source, resolved);
      }}
    >
      {children}
    </button>
  );
}
