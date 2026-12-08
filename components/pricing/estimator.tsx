"use client";

import { useId, useMemo, useState, type ReactNode } from "react";

import StartProjectButton from "@/components/contact/start-project-button";
import { primaryCta, secondaryCta } from "@/components/ui/cta-classes";
import {
  DAY_RATE_EUR,
  carePlans,
  companionAppsByKind,
  estimateProject,
  extraIds,
  featuresByKind,
  projectKinds,
  scopes,
  type EstimateInput,
  type ExtraId,
  type FeatureId,
  type ProjectKind,
} from "@/config/pricing";
import { useTranslation } from "@/i18n/client";
import { trackEstimateSent } from "@/lib/analytics";

import { usePriceFormatter } from "./currency";

const INITIAL_INPUT: EstimateInput = {
  kind: "webapp",
  scope: "small",
  features: ["auth"],
  extras: [],
  languages: 1,
  addMobileApp: false,
  addDesktopApp: false,
  rush: false,
};

const LANGUAGE_COUNTS = [1, 2, 3, 4, 5];

function toggle<T>(list: T[], value: T) {
  return list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value];
}

function Step({
  number,
  title,
  children,
}: {
  number: number;
  title: string;
  children: ReactNode;
}) {
  const id = useId();

  return (
    <div
      aria-labelledby={id}
      className="rounded-2xl border border-default-200 bg-default-50/40 p-4 sm:p-5"
      role="group"
    >
      <h3 className="mb-4 flex items-center gap-3 font-semibold" id={id}>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
          {number}
        </span>
        {title}
      </h3>
      {children}
    </div>
  );
}

/** A native radio or checkbox dressed as a selectable card. */
function Choice({
  type,
  name,
  checked,
  label,
  hint,
  onChange,
}: {
  type: "radio" | "checkbox";
  name: string;
  checked: boolean;
  label: string;
  hint?: string;
  onChange: () => void;
}) {
  return (
    <label
      className={`flex cursor-pointer gap-3 rounded-xl border p-3 transition-colors focus-within:ring-2 focus-within:ring-primary ${
        checked
          ? "border-primary bg-primary/10"
          : "border-default-200 hover:border-default-400"
      }`}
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
            <svg
              className="h-3 w-3 text-primary-foreground"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3.5}
              viewBox="0 0 24 24"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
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

export default function Estimator() {
  const { t } = useTranslation("services");
  const format = usePriceFormatter();
  const [input, setInput] = useState<EstimateInput>(INITIAL_INPUT);
  const estimate = useMemo(() => estimateProject(input), [input]);
  const name = useId();

  const allowedFeatures = featuresByKind[input.kind];
  const companions = companionAppsByKind[input.kind];
  const carePlan = carePlans.find((plan) => plan.id === estimate.carePlanId);

  const range = t("common.between", {
    low: format(estimate.lowEur),
    high: format(estimate.highEur),
  });
  const weeks = t("common.weeks", {
    min: estimate.weeks[0],
    max: estimate.weeks[1],
  });
  const packageName = estimate.packageId
    ? t(`packages.${estimate.packageId}.name`)
    : t("estimator.result.noPackage");

  const selectKind = (kind: ProjectKind) =>
    setInput((previous) => ({
      ...previous,
      kind,
      features: previous.features.filter((feature) =>
        featuresByKind[kind].includes(feature),
      ),
      addMobileApp: previous.addMobileApp && companionAppsByKind[kind].mobile,
      addDesktopApp:
        previous.addDesktopApp && companionAppsByKind[kind].desktop,
    }));

  /** The estimate as plain text for the contact form, built on click. */
  const buildPrefill = () => {
    const kindLabel = t(`estimator.kinds.${input.kind}.label`);
    const scopeLabel = t(`estimator.scopes.${input.scope}.label`).toLowerCase();
    const none = t("estimator.summary.none");
    const list = (items: string[]) => (items.length ? items.join(", ") : none);
    const line = (label: string, value: string) =>
      t("estimator.summary.line", { label, value });
    const companionApps = [
      input.addMobileApp && companions.mobile
        ? t("estimator.kinds.mobile.label")
        : null,
      input.addDesktopApp && companions.desktop
        ? t("estimator.kinds.desktop.label")
        : null,
    ].filter((item): item is string => Boolean(item));

    const brief = [
      line(t("estimator.summary.kind"), `${kindLabel} (${scopeLabel})`),
      line(
        t("estimator.summary.features"),
        list(
          input.features
            .filter((feature) => allowedFeatures.includes(feature))
            .map((feature) => t(`estimator.features.${feature}`)),
        ),
      ),
      line(
        t("estimator.summary.extras"),
        list(input.extras.map((extra) => t(`estimator.extras.${extra}`))),
      ),
      line(t("estimator.summary.languages"), String(input.languages)),
      companionApps.length
        ? line(t("estimator.summary.companions"), companionApps.join(", "))
        : null,
      line(
        t("estimator.summary.timeline"),
        t(`estimator.timeline.${input.rush ? "rush" : "standard"}.label`),
      ),
      line(t("estimator.summary.estimate"), `${range}, ${weeks}`),
    ]
      .filter((item): item is string => Boolean(item))
      .join("\n");

    return {
      subject: t("estimator.summary.subject", {
        kind: kindLabel,
        scope: scopeLabel,
      }),
      brief,
    };
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <div className="space-y-4">
        <Step number={1} title={t("estimator.steps.kind")}>
          <div className="grid gap-2 sm:grid-cols-2">
            {projectKinds.map((kind) => (
              <Choice
                key={kind}
                checked={input.kind === kind}
                hint={t(`estimator.kinds.${kind}.hint`)}
                label={t(`estimator.kinds.${kind}.label`)}
                name={`${name}-kind`}
                type="radio"
                onChange={() => selectKind(kind)}
              />
            ))}
          </div>
        </Step>

        <Step number={2} title={t("estimator.steps.scope")}>
          <div className="grid gap-2 sm:grid-cols-3">
            {scopes.map((scope) => (
              <Choice
                key={scope}
                checked={input.scope === scope}
                hint={t(`estimator.scopes.${scope}.hint`)}
                label={t(`estimator.scopes.${scope}.label`)}
                name={`${name}-scope`}
                type="radio"
                onChange={() =>
                  setInput((previous) => ({ ...previous, scope }))
                }
              />
            ))}
          </div>
        </Step>

        <Step number={3} title={t("estimator.steps.features")}>
          <div className="grid gap-2 sm:grid-cols-2">
            {allowedFeatures.map((feature: FeatureId) => (
              <Choice
                key={feature}
                checked={input.features.includes(feature)}
                label={t(`estimator.features.${feature}`)}
                name={`${name}-features`}
                type="checkbox"
                onChange={() =>
                  setInput((previous) => ({
                    ...previous,
                    features: toggle(previous.features, feature),
                  }))
                }
              />
            ))}
          </div>

          <fieldset className="mt-5">
            <legend className="text-sm font-medium">
              {t("estimator.languages")}{" "}
              <span className="font-normal text-default-500">
                ({t("estimator.languagesValue", { count: input.languages })})
              </span>
            </legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {LANGUAGE_COUNTS.map((count) => {
                const checked = input.languages === count;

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
                      name={`${name}-languages`}
                      type="radio"
                      onChange={() =>
                        setInput((previous) => ({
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
            <fieldset className="mt-5">
              <legend className="text-sm font-medium">
                {t("estimator.companions.title")}
              </legend>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {companions.mobile ? (
                  <Choice
                    checked={input.addMobileApp}
                    label={t("estimator.companions.mobile")}
                    name={`${name}-companions`}
                    type="checkbox"
                    onChange={() =>
                      setInput((previous) => ({
                        ...previous,
                        addMobileApp: !previous.addMobileApp,
                      }))
                    }
                  />
                ) : null}
                {companions.desktop ? (
                  <Choice
                    checked={input.addDesktopApp}
                    label={t("estimator.companions.desktop")}
                    name={`${name}-companions`}
                    type="checkbox"
                    onChange={() =>
                      setInput((previous) => ({
                        ...previous,
                        addDesktopApp: !previous.addDesktopApp,
                      }))
                    }
                  />
                ) : null}
              </div>
            </fieldset>
          ) : null}
        </Step>

        <Step number={4} title={t("estimator.steps.extras")}>
          <div className="grid gap-2 sm:grid-cols-2">
            {extraIds.map((extra: ExtraId) => (
              <Choice
                key={extra}
                checked={input.extras.includes(extra)}
                label={t(`estimator.extras.${extra}`)}
                name={`${name}-extras`}
                type="checkbox"
                onChange={() =>
                  setInput((previous) => ({
                    ...previous,
                    extras: toggle(previous.extras, extra),
                  }))
                }
              />
            ))}
          </div>
        </Step>

        <Step number={5} title={t("estimator.steps.timeline")}>
          <div className="grid gap-2 sm:grid-cols-2">
            {(["standard", "rush"] as const).map((pace) => (
              <Choice
                key={pace}
                checked={input.rush === (pace === "rush")}
                hint={t(`estimator.timeline.${pace}.hint`)}
                label={t(`estimator.timeline.${pace}.label`)}
                name={`${name}-timeline`}
                type="radio"
                onChange={() =>
                  setInput((previous) => ({
                    ...previous,
                    rush: pace === "rush",
                  }))
                }
              />
            ))}
          </div>
        </Step>
      </div>

      <aside className="h-fit rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 to-secondary/10 p-6 lg:sticky lg:top-24">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          {t("estimator.result.title")}
        </p>
        <div aria-live="polite">
          <p className="mt-4 text-sm text-default-500">
            {t("estimator.result.range")}
          </p>
          <p className="mt-1 text-3xl font-extrabold leading-tight">{range}</p>
          <dl className="mt-6 space-y-3 text-sm">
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
              <dd className="text-right font-semibold">{packageName}</dd>
            </div>
            {carePlan ? (
              <div className="flex justify-between gap-4">
                <dt className="text-default-500">
                  {t("estimator.result.carePlan")}
                </dt>
                <dd className="text-right font-semibold">
                  {t(`care.${carePlan.id}.name`)}
                  <span className="block font-normal text-default-500">
                    {format(carePlan.monthlyEur)} {t("common.perMonth")}
                  </span>
                </dd>
              </div>
            ) : null}
          </dl>
        </div>
        <p className="mt-6 text-xs leading-relaxed text-default-500">
          {t("estimator.result.note", { rate: format(DAY_RATE_EUR) })}
        </p>
        <div className="mt-6 flex flex-col gap-2">
          <StartProjectButton
            className={primaryCta}
            prefill={buildPrefill}
            source="estimator"
            onOpen={() =>
              trackEstimateSent(input.kind, input.scope, estimate.lowEur)
            }
          >
            {t("estimator.result.send")}
          </StartProjectButton>
          <button
            className={secondaryCta}
            type="button"
            onClick={() => setInput(INITIAL_INPUT)}
          >
            {t("estimator.result.reset")}
          </button>
        </div>
      </aside>
    </div>
  );
}
