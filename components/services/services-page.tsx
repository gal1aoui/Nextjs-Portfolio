import NextLink from "next/link";

import StartProjectButton from "@/components/contact/start-project-button";
import {
  CurrencyProvider,
  CurrencySwitcher,
  RegionNote,
  Price,
} from "@/components/pricing/currency";
import DeviceMockup from "@/components/projects/device-mockup";
import {
  getProjects,
  type Project,
  type ProjectId,
} from "@/components/projects/data";
import { primaryCta, secondaryCta } from "@/components/ui/cta-classes";
import {
  serviceIds,
  serviceStartingPrices,
  type ServiceId,
} from "@/config/pricing";
import { siteConfig } from "@/config/site";
import { localizePath } from "@/i18n/routing";
import { getTranslator } from "@/i18n/server";
import type { AppLanguage } from "@/i18n/settings";

import CheckIcon from "./check-icon";
import FaqList, { type FaqEntry } from "./faq-list";
import ServiceIcon from "./service-icon";

/** Shipped work that shows each service line (shown as links to the drawer). */
const proofByService: Partial<Record<ServiceId, ProjectId[]>> = {
  web: ["ticket-management", "9hiwa-coffee"],
  mobile: ["9hiwa", "9hiwa-coffee"],
  ai: ["acta", "helpdot"],
  devops: ["9hiwa"],
  seo: ["ngs-partners", "9hiwa"],
  design: ["ngs-partners", "assistromande"],
};

type TitledText = { title: string; text: string };

export default async function ServicesPage({ lng }: { lng: AppLanguage }) {
  const { t } = await getTranslator(lng, "services");
  const projects = getProjects(lng);
  const projectById = new Map(projects.map((project) => [project.id, project]));
  const featured = projects.slice(0, 3);

  const badges = t("hero.badges", {
    returnObjects: true,
    years: siteConfig.yearsOfExperience,
  }) as string[];
  const steps = t("process.steps", { returnObjects: true }) as TitledText[];
  const reasons = t("why.points", { returnObjects: true }) as TitledText[];
  const faq = t("faq.items", { returnObjects: true }) as FaqEntry[];

  return (
    <CurrencyProvider>
      <div className="container mx-auto max-w-6xl px-4 py-10 sm:py-14">
        <header className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            {t("hero.eyebrow")}
          </p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight sm:text-5xl">
            {t("hero.title")}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-default-600 sm:text-xl">
            {t("hero.subtitle")}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <NextLink
              className={primaryCta}
              href={localizePath(lng, "/estimator")}
            >
              {t("hero.primaryCta")}
            </NextLink>
            <StartProjectButton className={secondaryCta} source="services_hero">
              {t("hero.secondaryCta")}
            </StartProjectButton>
          </div>
          <ul className="mt-8 flex flex-wrap gap-2">
            {badges.map((badge) => (
              <li
                key={badge}
                className="rounded-full border border-default-200 bg-default-100/60 px-3 py-1 text-xs font-medium text-default-600 sm:text-sm"
              >
                {badge}
              </li>
            ))}
          </ul>
        </header>

        <section aria-labelledby="services-list" className="mt-16 sm:mt-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold" id="services-list">
                {t("list.title")}
              </h2>
              <p className="mt-2 text-default-600">{t("list.subtitle")}</p>
            </div>
            <div className="flex flex-col items-start gap-2 self-start sm:items-end sm:self-auto">
              <CurrencySwitcher />
              <RegionNote />
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {serviceIds.map((id) => {
              const points = t(`items.${id}.points`, {
                returnObjects: true,
              }) as string[];
              const proof = (proofByService[id] ?? [])
                .map((projectId) => projectById.get(projectId))
                .filter((project): project is Project => Boolean(project));

              return (
                <article
                  key={id}
                  className="flex scroll-mt-28 flex-col rounded-3xl border border-default-200 bg-default-50/40 p-6"
                  id={id}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <ServiceIcon id={id} />
                    </span>
                    <h3 className="text-lg font-bold leading-snug">
                      {t(`items.${id}.title`)}
                    </h3>
                  </div>
                  <p className="mt-4 leading-relaxed text-default-600">
                    {t(`items.${id}.summary`)}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-default-600">
                    {points.map((point) => (
                      <li key={point} className="flex gap-2">
                        <CheckIcon />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-6">
                    <p className="text-sm text-default-500">
                      {t("common.from")}{" "}
                      <Price
                        className="text-xl font-bold text-foreground"
                        eur={serviceStartingPrices[id]}
                      />
                      {id === "maintenance" ? ` ${t("common.perMonth")}` : null}
                    </p>
                    {proof.length ? (
                      <div className="mt-4">
                        <p className="text-xs font-semibold uppercase tracking-wider text-default-400">
                          {t("common.seeWork")}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {proof.map((project) => (
                            <NextLink
                              key={project.id}
                              className="rounded-full bg-default-100 px-3 py-1 text-sm font-medium transition-colors hover:text-primary"
                              href={localizePath(
                                lng,
                                `/projects?project=${project.id}`,
                              )}
                            >
                              {project.title}
                            </NextLink>
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="process" className="mt-20">
          <h2 className="text-3xl font-bold" id="process">
            {t("process.title")}
          </h2>
          <p className="mt-2 text-default-600">{t("process.subtitle")}</p>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="rounded-2xl border border-default-200 p-5"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  {index + 1}
                </span>
                <h3 className="mt-4 font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-default-600">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="why" className="mt-20">
          <h2 className="text-3xl font-bold" id="why">
            {t("why.title")}
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {reasons.map((reason) => (
              <div
                key={reason.title}
                className="flex gap-3 rounded-lg bg-primary/10 p-4 dark:bg-primary/20"
              >
                <span
                  aria-hidden
                  className="w-1 shrink-0 rounded-full bg-primary"
                />
                <div>
                  <h3 className="font-semibold">{reason.title}</h3>
                  <p className="mt-1 text-default-600">{reason.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="proof" className="mt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-bold" id="proof">
              {t("proof.title")}
            </h2>
            <NextLink
              className="text-sm font-semibold text-primary hover:underline"
              href={localizePath(lng, "/projects")}
            >
              {t("proof.cta")}
            </NextLink>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((project) => (
              <NextLink
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-default-200 transition-colors hover:border-primary"
                href={localizePath(lng, `/projects?project=${project.id}`)}
              >
                <DeviceMockup
                  project={project}
                  sizes={{
                    desktop:
                      "(max-width: 639px) 70vw, (max-width: 1023px) 35vw, 300px",
                    mobile:
                      "(max-width: 639px) 22vw, (max-width: 1023px) 11vw, 90px",
                  }}
                />
                <div className="p-5">
                  <p className="font-semibold">{project.title}</p>
                  <p className="mt-1 line-clamp-2 text-sm text-default-500">
                    {project.shortDescription}
                  </p>
                </div>
              </NextLink>
            ))}
          </div>
        </section>

        <section aria-labelledby="faq" className="mt-20">
          <h2 className="mb-6 text-3xl font-bold" id="faq">
            {t("faq.title")}
          </h2>
          <FaqList items={faq} />
        </section>

        <section className="mt-20 rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 to-secondary/10 p-8 text-center sm:p-12">
          <h2 className="text-2xl font-bold sm:text-3xl">{t("cta.title")}</h2>
          <p className="mx-auto mt-3 max-w-xl text-default-600">
            {t("cta.subtitle")}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <StartProjectButton className={primaryCta} source="services_cta">
              {t("cta.primary")}
            </StartProjectButton>
            <NextLink
              className={secondaryCta}
              href={localizePath(lng, "/estimator")}
            >
              {t("cta.secondary")}
            </NextLink>
          </div>
        </section>
      </div>
    </CurrencyProvider>
  );
}
