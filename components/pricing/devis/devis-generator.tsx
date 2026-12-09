"use client";

import { useId, useState } from "react";

import { primaryCta } from "@/components/ui/cta-classes";
import { useTranslation } from "@/i18n/client";
import { trackDevisDownloaded } from "@/lib/analytics";

import {
  devisTemplates,
  generateDevisPdf,
  type DevisContent,
  type DevisTemplate,
} from "./devis-pdf";

type Status = "idle" | "working" | "error";

/** A sketch of each layout, drawn as paper so it reads in both themes. */
function TemplatePreview({ template }: { template: DevisTemplate }) {
  const line = "h-[3px] rounded-full";

  if (template === "modern") {
    return (
      <div className="flex h-full flex-col bg-white">
        <div className="flex h-[30%] flex-col justify-center gap-1 bg-[#006fee] px-2">
          <span className={`${line} w-1/2 bg-white`} />
          <span className={`${line} w-1/4 bg-white/60`} />
        </div>
        <div className="flex flex-1 flex-col gap-[3px] p-2">
          <span className={`${line} w-1/3 bg-[#006fee]`} />
          <span className="h-[5px] bg-[#f5f9ff]" />
          <span className="h-[5px] bg-white" />
          <span className="h-[5px] bg-[#f5f9ff]" />
          <span className="ml-auto mt-auto h-3 w-1/2 rounded-sm bg-[#006fee]" />
        </div>
      </div>
    );
  }

  if (template === "minimal") {
    return (
      <div className="flex h-full flex-col gap-[3px] bg-white p-2">
        <span className={`${line} w-1/4 bg-neutral-800`} />
        <span className="mt-2 h-[6px] w-2/3 rounded-sm bg-neutral-800" />
        <span className="mt-1 h-px bg-neutral-800" />
        <span className="mt-1 h-px bg-neutral-200" />
        <span className="h-px bg-neutral-200" />
        <span className="h-px bg-neutral-200" />
        <span className="ml-auto mt-auto h-[6px] w-1/2 rounded-sm bg-neutral-800" />
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col gap-[3px] bg-white p-2">
      <div className="flex justify-between">
        <span className={`${line} w-1/3 bg-[#1c2b45]`} />
        <span className={`${line} w-1/4 bg-[#12386e]`} />
      </div>
      <span className="mt-1 h-[2px] bg-[#12386e]" />
      <span className="mt-1 h-[5px] bg-[#eef2f8]" />
      <span className="h-px bg-[#c9d3e3]" />
      <span className="h-px bg-[#c9d3e3]" />
      <span className="h-px bg-[#c9d3e3]" />
      <span className="ml-auto mt-auto h-3 w-1/2 rounded-sm border border-[#12386e]" />
    </div>
  );
}

/**
 * Turns the estimate into a PDF devis in one of three layouts. Everything
 * happens in the browser: the answers never leave the page.
 */
export default function DevisGenerator({
  buildContent,
  kind,
  hasClient,
}: {
  /** Called on download, so the PDF carries the latest name and company. */
  buildContent: () => { content: DevisContent; fileName: string };
  kind: string;
  hasClient: boolean;
}) {
  const { t } = useTranslation("services");
  const id = useId();
  const [template, setTemplate] = useState<DevisTemplate>("classic");
  const [status, setStatus] = useState<Status>("idle");

  const download = async () => {
    if (status === "working") return;
    setStatus("working");

    try {
      const { content, fileName } = buildContent();
      // pdf-lib itself loads here, on the first download.
      const bytes = await generateDevisPdf(content, template);
      const url = URL.createObjectURL(
        new Blob([bytes], { type: "application/pdf" }),
      );
      const link = document.createElement("a");

      link.href = url;
      link.download = fileName;
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 10_000);

      trackDevisDownloaded(template, kind);
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      aria-labelledby={`${id}-title`}
      className="mt-8 rounded-2xl border border-default-200 p-5 sm:p-6"
    >
      <h4 className="text-lg font-bold" id={`${id}-title`}>
        {t("estimator.devis.title")}
      </h4>
      <p className="mt-1 text-sm text-default-500">
        {t("estimator.devis.subtitle")}
      </p>

      <fieldset className="mt-5">
        <legend className="text-sm font-medium">
          {t("estimator.devis.templateLabel")}
        </legend>
        <div className="mt-3 grid grid-cols-3 gap-3 sm:max-w-md">
          {devisTemplates.map((option) => {
            const checked = template === option;

            return (
              <label
                key={option}
                className={`cursor-pointer rounded-xl border p-2 transition-colors focus-within:ring-2 focus-within:ring-primary ${
                  checked
                    ? "border-primary bg-primary/10"
                    : "border-default-200 hover:border-default-400"
                }`}
              >
                <input
                  checked={checked}
                  className="sr-only"
                  name={`${id}-template`}
                  type="radio"
                  onChange={() => setTemplate(option)}
                />
                <span
                  aria-hidden
                  className="block aspect-[3/4] overflow-hidden rounded-md shadow-sm ring-1 ring-black/10"
                >
                  <TemplatePreview template={option} />
                </span>
                <span className="mt-2 block text-sm font-medium">
                  {t(`estimator.devis.templates.${option}.label`)}
                </span>
                <span className="block text-xs text-default-500">
                  {t(`estimator.devis.templates.${option}.hint`)}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          className={`${primaryCta} disabled:cursor-wait disabled:opacity-70`}
          disabled={status === "working"}
          type="button"
          onClick={download}
        >
          {status === "working"
            ? t("estimator.devis.generating")
            : t("estimator.devis.download")}
        </button>
        {hasClient ? null : (
          <p className="text-xs text-default-500">
            {t("estimator.devis.nameHint")}
          </p>
        )}
      </div>
      {status === "error" ? (
        <p className="mt-3 text-sm text-danger" role="alert">
          {t("estimator.devis.error")}
        </p>
      ) : null}
    </section>
  );
}
