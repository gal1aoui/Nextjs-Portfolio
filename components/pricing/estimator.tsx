"use client";

import type { DevisContent } from "./devis/devis-pdf";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type MouseEvent,
  type ReactNode,
} from "react";

import StartProjectButton from "@/components/contact/start-project-button";
import { primaryCta, secondaryCta } from "@/components/ui/cta-classes";
import {
  DAY_RATE_EUR,
  RUSH_PRICE_FACTOR,
  carePlans,
  companionAppsByKind,
  convertFromEur,
  estimateProject,
  extraIds,
  featuresByKind,
  projectKinds,
  scopes,
  type EstimateInput,
  type EstimateLine,
  type ExtraId,
  type FeatureId,
  type ProjectKind,
  type Scope,
} from "@/config/pricing";
import { getWhatsAppHref, siteConfig } from "@/config/site";
import { useTranslation } from "@/i18n/client";
import { localizePath } from "@/i18n/routing";
import { isLanguage } from "@/i18n/settings";
import {
  trackEmailSent,
  trackEstimateSent,
  trackEstimatorStep,
  trackSocialLinkClicked,
} from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/icons";
import { sendEmail } from "@/lib/mailer";

import {
  useAmountFormatter,
  useCurrencyFormat,
  usePriceFormatter,
} from "./currency";
import DevisGenerator from "./devis/devis-generator";

/** One question per step, then the estimate with the contact form. */
const STEPS = [
  "kind",
  "scope",
  "features",
  "extras",
  "timeline",
  "result",
] as const;

type StepId = (typeof STEPS)[number];

const LAST_STEP = STEPS.length - 1;

/** Kind and size start unanswered, so the range follows a real choice. */
interface Answers extends Omit<EstimateInput, "kind" | "scope"> {
  kind: ProjectKind | null;
  scope: Scope | null;
}

const INITIAL_ANSWERS: Answers = {
  kind: null,
  scope: null,
  features: [],
  extras: [],
  languages: 1,
  addMobileApp: false,
  addDesktopApp: false,
  rush: false,
};

interface ContactFields {
  name: string;
  email: string;
  company: string;
  message: string;
  /** Honeypot: hidden from people, filled in by form bots. */
  website: string;
}

const EMPTY_CONTACT: ContactFields = {
  name: "",
  email: "",
  company: "",
  message: "",
  website: "",
};

type SendStatus = "idle" | "sending" | "sent" | "error";

const LANGUAGE_COUNTS = [1, 2, 3, 4, 5];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** Long enough to see the card light up before the next question. */
const AUTO_ADVANCE_MS = 260;

const inputClass =
  "mt-1.5 block w-full rounded-xl border border-default-200 bg-background px-3.5 py-2.5 text-base text-foreground transition-colors placeholder:text-default-400 hover:border-default-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 aria-[invalid=true]:border-danger sm:text-sm";

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function toggle<T>(list: T[], value: T) {
  return list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value];
}

/** A native radio or checkbox dressed as a selectable card. */
function Choice({
  type,
  name,
  checked,
  label,
  hint,
  onChange,
  onPick,
}: {
  type: "radio" | "checkbox";
  name: string;
  checked: boolean;
  label: string;
  hint?: string;
  onChange: () => void;
  /** Single-choice questions move on when a card is clicked or tapped. */
  onPick?: () => void;
}) {
  // Clicks that land on the input itself come from the keyboard (space or the
  // arrow keys), which stays on the question so people can compare options
  // and continue with the Next button.
  const handleClick = (event: MouseEvent<HTMLLabelElement>) => {
    if (onPick && !(event.target instanceof HTMLInputElement)) onPick();
  };

  return (
    // The wrapped native input carries the keyboard support; the click
    // handler only adds the pointer shortcut described above.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events
    <label
      className={`flex cursor-pointer gap-3 rounded-xl border p-3 transition-colors focus-within:ring-2 focus-within:ring-primary ${
        checked
          ? "border-primary bg-primary/10"
          : "border-default-200 hover:border-default-400"
      }`}
      onClick={handleClick}
    >
      <input
        checked={checked}
        className="sr-only"
        name={name}
        type={type}
        onChange={onChange}
      />
      <span
        aria-hidden
        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border ${
          type === "radio" ? "rounded-full" : "rounded"
        } ${checked ? "border-primary bg-primary" : "border-default-400"}`}
      >
        {checked ? (
          type === "radio" ? (
            <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground" />
          ) : (
            <CheckMark className="h-3 w-3 text-primary-foreground" />
          )
        ) : null}
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-medium text-foreground">
          {label}
        </span>
        {hint ? (
          <span className="mt-0.5 block text-xs text-default-500">{hint}</span>
        ) : null}
      </span>
    </label>
  );
}

function CheckMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={3.5}
      viewBox="0 0 24 24"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label className="text-sm font-medium" htmlFor={id}>
        {label}
      </label>
      {children}
      {error ? (
        <p className="mt-1 text-xs text-danger" id={`${id}-error`}>
          {error}
        </p>
      ) : null}
    </div>
  );
}

/**
 * The project estimator as a short questionnaire: one question per step, a
 * live range from the second answer on, then the estimate with a form that
 * sends it without leaving the page.
 */
export default function Estimator() {
  const { t } = useTranslation("services");
  const { t: tCommon } = useTranslation("common");
  const format = usePriceFormatter();
  const formatAmount = useAmountFormatter();
  const { currency, locale, language } = useCurrencyFormat();
  const id = useId();

  const [answers, setAnswers] = useState<Answers>(INITIAL_ANSWERS);
  const [step, setStep] = useState(0);
  const [furthest, setFurthest] = useState(0);
  const [contact, setContact] = useState<ContactFields>(EMPTY_CONTACT);
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [status, setStatus] = useState<SendStatus>("idle");

  const cardRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLParagraphElement>(null);
  const advanceTimer = useRef<number | undefined>(undefined);
  const hasNavigated = useRef(false);

  const { kind, scope } = answers;
  const estimate = useMemo(
    () =>
      answers.kind && answers.scope
        ? estimateProject({
            ...answers,
            kind: answers.kind,
            scope: answers.scope,
          })
        : null,
    [answers],
  );

  const stepId: StepId = STEPS[step];
  const allowedFeatures = kind ? featuresByKind[kind] : [];
  const companions = kind
    ? companionAppsByKind[kind]
    : { mobile: false, desktop: false };
  const carePlan = estimate
    ? carePlans.find((plan) => plan.id === estimate.carePlanId)
    : undefined;

  const range = estimate
    ? t("common.between", {
        low: format(estimate.lowEur),
        high: format(estimate.highEur),
      })
    : "";
  const weeks = estimate
    ? t("common.weeks", { min: estimate.weeks[0], max: estimate.weeks[1] })
    : "";
  const packageName = estimate?.packageId
    ? t(`packages.${estimate.packageId}.name`)
    : t("estimator.result.noPackage");

  const kindLabel = kind ? t(`estimator.kinds.${kind}.label`) : "";
  const scopeLabel = scope
    ? t(`estimator.scopes.${scope}.label`).toLowerCase()
    : "";

  /** The answers as label and value pairs: shown on the result, emailed. */
  const answerRows = (() => {
    if (!kind || !scope) return [];

    const none = t("estimator.summary.none");
    const list = (items: string[]) => (items.length ? items.join(", ") : none);
    const companionApps = [
      answers.addMobileApp && companions.mobile
        ? t("estimator.kinds.mobile.label")
        : null,
      answers.addDesktopApp && companions.desktop
        ? t("estimator.kinds.desktop.label")
        : null,
    ].filter((item): item is string => Boolean(item));

    return [
      {
        key: "kind",
        label: t("estimator.summary.kind"),
        value: `${kindLabel} (${scopeLabel})`,
      },
      {
        key: "features",
        label: t("estimator.summary.features"),
        value: list(
          answers.features
            .filter((feature) => allowedFeatures.includes(feature))
            .map((feature) => t(`estimator.features.${feature}`)),
        ),
      },
      {
        key: "extras",
        label: t("estimator.summary.extras"),
        value: list(
          answers.extras.map((extra) => t(`estimator.extras.${extra}`)),
        ),
      },
      {
        key: "languages",
        label: t("estimator.summary.languages"),
        value: String(answers.languages),
      },
      ...(companionApps.length
        ? [
            {
              key: "companions",
              label: t("estimator.summary.companions"),
              value: companionApps.join(", "),
            },
          ]
        : []),
      {
        key: "timeline",
        label: t("estimator.summary.timeline"),
        value: t(
          `estimator.timeline.${answers.rush ? "rush" : "standard"}.label`,
        ),
      },
    ];
  })();

  const subject = t("estimator.summary.subject", {
    kind: kindLabel,
    scope: scopeLabel,
  });
  const briefLines = [
    ...answerRows,
    { label: t("estimator.summary.estimate"), value: `${range}, ${weeks}` },
  ].map(({ label, value }) => t("estimator.summary.line", { label, value }));

  const lineLabel = (lineId: EstimateLine["id"]) => {
    if (lineId.startsWith("feature.")) {
      return t(`estimator.features.${lineId.slice("feature.".length)}`);
    }
    if (lineId.startsWith("extra.")) {
      return t(`estimator.extras.${lineId.slice("extra.".length)}`);
    }
    if (lineId === "base") {
      return t("estimator.devis.pdf.lines.base", {
        kind: kindLabel,
        scope: scopeLabel,
      });
    }

    return t(`estimator.devis.pdf.lines.${lineId}`, {
      count: answers.languages - 1,
    });
  };

  /**
   * The estimate as a devis: each line in half days at the day rate of the
   * selected currency, so every row and the total add up exactly.
   */
  const buildDevis = () => {
    if (!estimate) throw new Error("No estimate yet");

    const now = new Date();
    const stamp = now.toISOString().slice(0, 10).replace(/-/g, "");
    const number = `${t("estimator.devis.pdf.prefix")}-${stamp}-${Math.random()
      .toString(36)
      .slice(2, 6)
      .toUpperCase()}`;
    const dayRate = convertFromEur(DAY_RATE_EUR, currency);
    const dayCount = new Intl.NumberFormat(locale, {
      maximumFractionDigits: 1,
    });
    const items = estimate.lines.map((line) => {
      const days = Math.max(0.5, Math.round(line.days * 2) / 2);

      return { description: lineLabel(line.id), days, amount: days * dayRate };
    });
    const buildTotal = items.reduce((sum, item) => sum + item.amount, 0);
    const rushAmount = estimate.rush
      ? Math.round(buildTotal * (RUSH_PRICE_FACTOR - 1))
      : 0;
    const company = contact.company.trim();
    const client = [company, contact.name.trim(), contact.email.trim()].filter(
      Boolean,
    );
    const site = siteConfig.url.replace(/^https?:\/\//, "");
    const pageLanguage = isLanguage(language) ? language : "en";
    const title = t("estimator.devis.pdf.title");

    const content: DevisContent = {
      language: pageLanguage === "fr" ? "fr-FR" : "en-US",
      documentTitle: `${title} ${number}`,
      title,
      number: t("estimator.devis.pdf.number", { number }),
      date: t("estimator.devis.pdf.date", {
        date: new Intl.DateTimeFormat(
          pageLanguage === "fr" ? "fr-FR" : "en-US",
          { dateStyle: "long" },
        ).format(now),
      }),
      issuer: {
        name: siteConfig.author,
        lines: [
          t("estimator.devis.pdf.issuerRole"),
          site,
          `WhatsApp ${siteConfig.phone.display}`,
        ],
      },
      clientLabel: t("estimator.devis.pdf.for"),
      client: client.length ? client : [t("estimator.devis.pdf.forFallback")],
      projectLabel: t("estimator.devis.pdf.project"),
      project: `${kindLabel} (${scopeLabel})`,
      timelineLabel: t("estimator.devis.pdf.timeline"),
      timeline: weeks,
      columns: {
        description: t("estimator.devis.pdf.description"),
        days: t("estimator.devis.pdf.days"),
        rate: t("estimator.devis.pdf.rate"),
        amount: t("estimator.devis.pdf.amount"),
      },
      lines: [
        ...items.map((item) => ({
          description: item.description,
          days: dayCount.format(item.days),
          rate: formatAmount(dayRate),
          amount: formatAmount(item.amount),
        })),
        ...(estimate.rush
          ? [
              {
                description: t("estimator.devis.pdf.lines.rush"),
                days: "",
                rate: "",
                amount: formatAmount(rushAmount),
              },
            ]
          : []),
      ],
      subtotalLabel: t("estimator.devis.pdf.subtotal"),
      subtotal: formatAmount(buildTotal + rushAmount),
      rangeLabel: t("estimator.devis.pdf.range"),
      range,
      details: [
        { label: t("estimator.result.package"), value: packageName },
        ...(carePlan
          ? [
              {
                label: t("estimator.result.carePlan"),
                value: `${t(`care.${carePlan.id}.name`)}, ${format(
                  carePlan.monthlyEur,
                )} ${t("common.perMonth")}`,
              },
            ]
          : []),
      ],
      notesTitle: t("estimator.devis.pdf.notesTitle"),
      notes: [
        t("estimator.devis.pdf.notes.indicative"),
        t("estimator.devis.pdf.notes.excludes"),
        t("estimator.devis.pdf.notes.currency", { currency }),
      ],
      footer: t("estimator.devis.pdf.footer", {
        site: `${site}${localizePath(pageLanguage, "/estimator")}`,
      }),
    };

    return {
      content,
      fileName: `${t("estimator.devis.pdf.fileName")}-${number}.pdf`,
    };
  };

  const canContinue =
    (stepId !== "kind" || kind !== null) &&
    (stepId !== "scope" || scope !== null);

  const goTo = (target: number) => {
    window.clearTimeout(advanceTimer.current);

    const next = Math.min(Math.max(target, 0), LAST_STEP);

    hasNavigated.current = true;
    setStep(next);
    setFurthest((previous) => Math.max(previous, next));
    trackEstimatorStep(STEPS[next], next + 1);
  };

  const advanceSoon = () => {
    window.clearTimeout(advanceTimer.current);
    advanceTimer.current = window.setTimeout(
      () => goTo(step + 1),
      AUTO_ADVANCE_MS,
    );
  };

  useEffect(() => () => window.clearTimeout(advanceTimer.current), []);

  // After Back, Next or a step pill, the new question takes focus so screen
  // readers announce it, and the card scrolls back up when a long step left
  // its top above the screen. Nothing moves on the first render.
  useEffect(() => {
    if (!hasNavigated.current) return;

    headingRef.current?.focus({ preventScroll: true });

    const card = cardRef.current;

    if (card && card.getBoundingClientRect().top < 72) {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      card.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  }, [step]);

  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  const selectKind = (next: ProjectKind) =>
    setAnswers((previous) => ({
      ...previous,
      kind: next,
      features: previous.features.filter((feature) =>
        featuresByKind[next].includes(feature),
      ),
      addMobileApp: previous.addMobileApp && companionAppsByKind[next].mobile,
      addDesktopApp:
        previous.addDesktopApp && companionAppsByKind[next].desktop,
    }));

  const updateContact = (field: keyof ContactFields, value: string) => {
    setContact((previous) => ({ ...previous, [field]: value }));
    if (field === "name" || field === "email") {
      setErrors((previous) => ({ ...previous, [field]: undefined }));
    }
  };

  const startOver = () => {
    setAnswers(INITIAL_ANSWERS);
    setFurthest(0);
    setStatus("idle");
    setErrors({});
    // Keep who they are, drop what they wrote about the last project.
    setContact((previous) => ({ ...previous, message: "", website: "" }));
    goTo(0);
  };

  /** Same layout as the contact form's email, with the answers inline. */
  const buildEmailHtml = () => {
    const name = escapeHtml(contact.name.trim());
    const email = escapeHtml(contact.email.trim());
    const company = escapeHtml(contact.company.trim());
    const message = escapeHtml(contact.message.trim()).replace(
      /\r?\n/g,
      "<br />",
    );

    return [
      `<p><b>${tCommon("contact.template.greeting")}</b></p>`,
      `<p>${
        company
          ? tCommon("contact.template.intro", { company, name })
          : tCommon("contact.template.introNoCompany", { name })
      }</p>`,
      `<p><b>${tCommon("contact.template.estimate")}</b><br />${briefLines
        .map(escapeHtml)
        .join("<br />")}</p>`,
      message
        ? `<p><b>${tCommon("contact.template.projectDetails")}</b><br />${message}</p>`
        : "",
      `<p>${tCommon("contact.template.closing")}</p>`,
      `<p><b>${name}</b><br />${email}${company ? `<br /><u>${company}</u>` : ""}</p>`,
    ].join("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (status === "sending" || !estimate || !kind || !scope) return;

    const email = contact.email.trim();
    const nextErrors = {
      name: contact.name.trim()
        ? undefined
        : tCommon("contact.errors.nameRequired"),
      email: !email
        ? tCommon("contact.errors.emailRequired")
        : EMAIL_PATTERN.test(email)
          ? undefined
          : tCommon("contact.errors.emailInvalid"),
    };

    setErrors(nextErrors);

    if (nextErrors.name || nextErrors.email) {
      (nextErrors.name ? nameRef : emailRef).current?.focus();

      return;
    }

    // Bots fill every field; people never see this one.
    if (contact.website) {
      setStatus("sent");

      return;
    }

    setStatus("sending");

    const startedAt = performance.now();

    try {
      const result = await sendEmail(
        { name: contact.name, email, subject },
        buildEmailHtml(),
      );
      const elapsed = Math.round(performance.now() - startedAt);

      if (result.error) {
        trackEmailSent(false, elapsed);
        setStatus("error");

        return;
      }

      trackEmailSent(true, elapsed);
      trackEstimateSent(kind, scope, estimate.lowEur);
      setStatus("sent");
    } catch {
      trackEmailSent(false);
      setStatus("error");
    }
  };

  const firstName = contact.name.trim().split(/\s+/)[0] ?? "";
  const questionId = `${id}-question`;

  return (
    <div
      ref={cardRef}
      data-floating-avoid
      className="scroll-mt-24 rounded-3xl border border-default-200 bg-default-50/40 p-5 sm:p-8"
    >
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-medium text-default-500">
          {t("estimator.progress", {
            current: step + 1,
            total: STEPS.length,
          })}
        </p>
        <ol className="hidden items-center gap-1 lg:flex">
          {STEPS.map((item, index) => {
            const label = t(`estimator.stepLabels.${item}`);

            if (index === step) {
              return (
                <li key={item}>
                  <span
                    aria-current="step"
                    className="block rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground"
                  >
                    {label}
                  </span>
                </li>
              );
            }

            return (
              <li key={item}>
                {index <= furthest ? (
                  <button
                    className="rounded-full px-3 py-1 text-xs font-semibold text-default-600 transition-colors hover:bg-default-100 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    type="button"
                    onClick={() => goTo(index)}
                  >
                    {label}
                  </button>
                ) : (
                  <span className="block px-3 py-1 text-xs font-semibold text-default-400">
                    {label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
      <div
        aria-hidden
        className="mt-3 h-1.5 overflow-hidden rounded-full bg-default-200"
      >
        <div
          className="h-full rounded-full bg-primary motion-safe:transition-[width] motion-safe:duration-500"
          style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
        />
      </div>

      <div
        key={stepId}
        className="mt-8 motion-safe:animate-[estimator-step-in_0.35s_ease-out]"
      >
        <h3
          ref={headingRef}
          className="text-xl font-bold outline-none sm:text-2xl"
          id={questionId}
          tabIndex={-1}
        >
          {t(`estimator.steps.${stepId}`)}
        </h3>
        {stepId === "features" || stepId === "extras" ? (
          <p className="mt-1 text-sm text-default-500">
            {t("estimator.multiHint")}
          </p>
        ) : null}

        <div aria-labelledby={questionId} className="mt-5" role="group">
          {stepId === "kind" ? (
            <div className="grid gap-2 sm:grid-cols-2">
              {projectKinds.map((option) => (
                <Choice
                  key={option}
                  checked={kind === option}
                  hint={t(`estimator.kinds.${option}.hint`)}
                  label={t(`estimator.kinds.${option}.label`)}
                  name={`${id}-kind`}
                  type="radio"
                  onChange={() => selectKind(option)}
                  onPick={advanceSoon}
                />
              ))}
            </div>
          ) : null}

          {stepId === "scope" ? (
            <div className="grid gap-2 sm:grid-cols-3">
              {scopes.map((option) => (
                <Choice
                  key={option}
                  checked={scope === option}
                  hint={t(`estimator.scopes.${option}.hint`)}
                  label={t(`estimator.scopes.${option}.label`)}
                  name={`${id}-scope`}
                  type="radio"
                  onChange={() =>
                    setAnswers((previous) => ({ ...previous, scope: option }))
                  }
                  onPick={advanceSoon}
                />
              ))}
            </div>
          ) : null}

          {stepId === "features" ? (
            <>
              <div className="grid gap-2 sm:grid-cols-2">
                {allowedFeatures.map((feature: FeatureId) => (
                  <Choice
                    key={feature}
                    checked={answers.features.includes(feature)}
                    label={t(`estimator.features.${feature}`)}
                    name={`${id}-features`}
                    type="checkbox"
                    onChange={() =>
                      setAnswers((previous) => ({
                        ...previous,
                        features: toggle(previous.features, feature),
                      }))
                    }
                  />
                ))}
              </div>

              <fieldset className="mt-6">
                <legend className="text-sm font-medium">
                  {t("estimator.languages")}{" "}
                  <span className="font-normal text-default-500">
                    (
                    {t("estimator.languagesValue", {
                      count: answers.languages,
                    })}
                    )
                  </span>
                </legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {LANGUAGE_COUNTS.map((count) => {
                    const checked = answers.languages === count;

                    return (
                      <label
                        key={count}
                        className={`flex h-9 w-11 cursor-pointer items-center justify-center rounded-lg border text-sm font-semibold transition-colors focus-within:ring-2 focus-within:ring-primary ${
                          checked
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-default-200 hover:border-default-400"
                        }`}
                      >
                        <input
                          checked={checked}
                          className="sr-only"
                          name={`${id}-languages`}
                          type="radio"
                          onChange={() =>
                            setAnswers((previous) => ({
                              ...previous,
                              languages: count,
                            }))
                          }
                        />
                        {count}
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {companions.mobile || companions.desktop ? (
                <fieldset className="mt-6">
                  <legend className="text-sm font-medium">
                    {t("estimator.companions.title")}
                  </legend>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    {companions.mobile ? (
                      <Choice
                        checked={answers.addMobileApp}
                        label={t("estimator.companions.mobile")}
                        name={`${id}-companions`}
                        type="checkbox"
                        onChange={() =>
                          setAnswers((previous) => ({
                            ...previous,
                            addMobileApp: !previous.addMobileApp,
                          }))
                        }
                      />
                    ) : null}
                    {companions.desktop ? (
                      <Choice
                        checked={answers.addDesktopApp}
                        label={t("estimator.companions.desktop")}
                        name={`${id}-companions`}
                        type="checkbox"
                        onChange={() =>
                          setAnswers((previous) => ({
                            ...previous,
                            addDesktopApp: !previous.addDesktopApp,
                          }))
                        }
                      />
                    ) : null}
                  </div>
                </fieldset>
              ) : null}
            </>
          ) : null}

          {stepId === "extras" ? (
            <div className="grid gap-2 sm:grid-cols-2">
              {extraIds.map((extra: ExtraId) => (
                <Choice
                  key={extra}
                  checked={answers.extras.includes(extra)}
                  label={t(`estimator.extras.${extra}`)}
                  name={`${id}-extras`}
                  type="checkbox"
                  onChange={() =>
                    setAnswers((previous) => ({
                      ...previous,
                      extras: toggle(previous.extras, extra),
                    }))
                  }
                />
              ))}
            </div>
          ) : null}

          {stepId === "timeline" ? (
            <div className="grid gap-2 sm:grid-cols-2">
              {(["standard", "rush"] as const).map((pace) => (
                <Choice
                  key={pace}
                  checked={answers.rush === (pace === "rush")}
                  hint={t(`estimator.timeline.${pace}.hint`)}
                  label={t(`estimator.timeline.${pace}.label`)}
                  name={`${id}-timeline`}
                  type="radio"
                  onChange={() =>
                    setAnswers((previous) => ({
                      ...previous,
                      rush: pace === "rush",
                    }))
                  }
                  onPick={advanceSoon}
                />
              ))}
            </div>
          ) : null}

          {stepId === "result" && estimate ? (
            <>
              <div className="grid gap-8 lg:grid-cols-2">
                <div>
                  <div className="rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 to-secondary/10 p-5 sm:p-6">
                    <p className="text-sm text-default-500">
                      {t("estimator.result.range")}
                    </p>
                    <p className="mt-1 text-3xl font-extrabold leading-tight">
                      {range}
                    </p>
                    <dl className="mt-5 space-y-3 text-sm">
                      <div className="flex justify-between gap-4">
                        <dt className="text-default-500">
                          {t("estimator.result.timeline")}
                        </dt>
                        <dd className="text-right font-semibold">{weeks}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-default-500">
                          {t("estimator.result.package")}
                        </dt>
                        <dd className="text-right font-semibold">
                          {packageName}
                        </dd>
                      </div>
                      {carePlan ? (
                        <div className="flex justify-between gap-4">
                          <dt className="text-default-500">
                            {t("estimator.result.carePlan")}
                          </dt>
                          <dd className="text-right font-semibold">
                            {t(`care.${carePlan.id}.name`)}
                            <span className="block whitespace-nowrap font-normal text-default-500">
                              {format(carePlan.monthlyEur)}{" "}
                              {t("common.perMonth")}
                            </span>
                          </dd>
                        </div>
                      ) : null}
                    </dl>
                  </div>

                  <h4 className="mt-6 text-xs font-semibold uppercase tracking-wider text-default-500">
                    {t("estimator.answers")}
                  </h4>
                  <dl className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 text-sm">
                    {answerRows.map((row) => (
                      <div key={row.key} className="contents">
                        <dt className="text-default-500">{row.label}</dt>
                        <dd className="font-medium">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {status === "sent" ? (
                  <div
                    className="flex h-fit flex-col items-start gap-3 rounded-2xl border border-success/40 bg-success/10 p-6"
                    role="status"
                  >
                    <span
                      aria-hidden
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-success text-success-foreground"
                    >
                      <CheckMark className="h-5 w-5" />
                    </span>
                    <p
                      ref={successRef}
                      className="text-lg font-bold outline-none"
                      tabIndex={-1}
                    >
                      {t("estimator.contact.successTitle", { name: firstName })}
                    </p>
                    <p className="text-sm text-default-600">
                      {t("estimator.contact.successText")}
                    </p>
                  </div>
                ) : (
                  <form noValidate className="relative" onSubmit={handleSubmit}>
                    <h4 className="text-lg font-bold">
                      {t("estimator.contact.title")}
                    </h4>
                    <p className="mt-1 text-sm text-default-500">
                      {t("estimator.contact.subtitle")}
                    </p>

                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      <Field
                        error={errors.name}
                        id={`${id}-name`}
                        label={t("estimator.contact.name")}
                      >
                        <input
                          ref={nameRef}
                          aria-describedby={
                            errors.name ? `${id}-name-error` : undefined
                          }
                          aria-invalid={Boolean(errors.name)}
                          autoComplete="name"
                          className={inputClass}
                          id={`${id}-name`}
                          maxLength={120}
                          name="name"
                          type="text"
                          value={contact.name}
                          onChange={(event) =>
                            updateContact("name", event.target.value)
                          }
                        />
                      </Field>
                      <Field
                        error={errors.email}
                        id={`${id}-email`}
                        label={t("estimator.contact.email")}
                      >
                        <input
                          ref={emailRef}
                          aria-describedby={
                            errors.email ? `${id}-email-error` : undefined
                          }
                          aria-invalid={Boolean(errors.email)}
                          autoComplete="email"
                          className={inputClass}
                          id={`${id}-email`}
                          inputMode="email"
                          maxLength={200}
                          name="email"
                          type="email"
                          value={contact.email}
                          onChange={(event) =>
                            updateContact("email", event.target.value)
                          }
                        />
                      </Field>
                    </div>
                    <div className="mt-4 space-y-4">
                      <Field
                        id={`${id}-company`}
                        label={t("estimator.contact.company")}
                      >
                        <input
                          autoComplete="organization"
                          className={inputClass}
                          id={`${id}-company`}
                          maxLength={120}
                          name="company"
                          type="text"
                          value={contact.company}
                          onChange={(event) =>
                            updateContact("company", event.target.value)
                          }
                        />
                      </Field>
                      <Field
                        id={`${id}-message`}
                        label={t("estimator.contact.message")}
                      >
                        <textarea
                          className={`${inputClass} resize-y`}
                          id={`${id}-message`}
                          maxLength={2000}
                          name="message"
                          placeholder={t(
                            "estimator.contact.messagePlaceholder",
                          )}
                          rows={3}
                          value={contact.message}
                          onChange={(event) =>
                            updateContact("message", event.target.value)
                          }
                        />
                      </Field>
                    </div>

                    <div
                      aria-hidden
                      className="absolute -left-[9999px] h-px w-px overflow-hidden"
                    >
                      <input
                        autoComplete="off"
                        name="website"
                        tabIndex={-1}
                        type="text"
                        value={contact.website}
                        onChange={(event) =>
                          updateContact("website", event.target.value)
                        }
                      />
                    </div>

                    <button
                      className={`${primaryCta} mt-5 w-full disabled:cursor-wait disabled:opacity-70`}
                      disabled={status === "sending"}
                      type="submit"
                    >
                      {status === "sending"
                        ? t("estimator.contact.sending")
                        : t("estimator.contact.send")}
                    </button>
                    <p className="mt-3 text-xs text-default-500">
                      {t("estimator.contact.privacy")}
                    </p>
                    {status === "error" ? (
                      <p className="mt-3 text-sm text-danger" role="alert">
                        {t("estimator.contact.error")}
                      </p>
                    ) : null}
                    <StartProjectButton
                      className="mt-4 text-left text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      prefill={() => ({
                        subject,
                        brief: briefLines.join("\n"),
                      })}
                      source="estimator_call"
                    >
                      {t("estimator.contact.call")}
                    </StartProjectButton>
                    <a
                      className="mt-3 flex w-fit items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      href={getWhatsAppHref(
                        t("estimator.contact.whatsappPrefill", {
                          project: `${kindLabel} (${scopeLabel})`,
                          range,
                          weeks,
                        }),
                      )}
                      rel="noopener noreferrer"
                      target="_blank"
                      onClick={() =>
                        trackSocialLinkClicked(
                          "whatsapp",
                          siteConfig.links.whatsapp,
                        )
                      }
                    >
                      <WhatsAppIcon size={16} />
                      {t("estimator.contact.whatsapp")}
                    </a>
                  </form>
                )}
              </div>
              <DevisGenerator
                buildContent={buildDevis}
                hasClient={Boolean(
                  contact.name.trim() || contact.company.trim(),
                )}
                kind={kind ?? ""}
              />
            </>
          ) : null}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 border-t border-default-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
        {stepId === "result" ? (
          <p className="text-xs leading-relaxed text-default-500 sm:max-w-md">
            {t("estimator.result.note", { rate: format(DAY_RATE_EUR) })}
          </p>
        ) : (
          <div aria-live="polite" className="min-w-0">
            {estimate ? (
              <>
                <p className="text-xs font-semibold uppercase tracking-wider text-default-500">
                  {t("estimator.live")}
                </p>
                <p className="mt-0.5 font-bold">{range}</p>
                <p className="text-sm text-default-500">{weeks}</p>
              </>
            ) : (
              <p className="text-sm text-default-500">
                {t("estimator.liveHint")}
              </p>
            )}
          </div>
        )}
        <div className="flex gap-3 sm:shrink-0">
          {step > 0 ? (
            <button
              className={`${secondaryCta} flex-1 sm:flex-none`}
              type="button"
              onClick={() => goTo(step - 1)}
            >
              {t("estimator.back")}
            </button>
          ) : null}
          {stepId === "result" ? (
            <button
              className={`${secondaryCta} flex-1 sm:flex-none`}
              type="button"
              onClick={startOver}
            >
              {t("estimator.result.reset")}
            </button>
          ) : (
            <button
              className={`${primaryCta} flex-1 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none`}
              disabled={!canContinue}
              type="button"
              onClick={() => goTo(step + 1)}
            >
              {step === LAST_STEP - 1
                ? t("estimator.seeEstimate")
                : t("estimator.next")}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
