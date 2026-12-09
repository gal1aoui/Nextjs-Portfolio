"use client";

import NextLink from "next/link";
import { useEffect, useRef } from "react";

import {
  CurrencyProvider,
  CurrencySwitcher,
  RegionNote,
} from "@/components/pricing/currency";
import Estimator from "@/components/pricing/estimator";
import { useTranslation } from "@/i18n/client";
import { localizePath } from "@/i18n/routing";
import type { AppLanguage } from "@/i18n/settings";

import {
  ANY_MOTION_MEDIA,
  gsap,
  ScrollTrigger,
  useGSAP,
} from "../gsap/gsap-config";

/**
 * The same estimator as the classic pricing page, so both experiences quote
 * from config/pricing.ts. Its last step sends the estimate in place.
 */
export default function PricingEstimator({ lng }: { lng: AppLanguage }) {
  const { t } = useTranslation("services");
  const { t: tModern } = useTranslation("modern");
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(ANY_MOTION_MEDIA, () => {
        const header = sectionRef.current?.querySelector<HTMLElement>(
          "[data-pricing-header]",
        );

        if (!header) return;

        gsap.from(header.children, {
          y: 30,
          opacity: 0,
          stagger: 0.08,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: header, start: "top 80%", once: true },
        });
      });
    },
    { scope: sectionRef },
  );

  // Every estimator step has its own height, which moves the sections below.
  // Their scroll-triggered reveals keep the old positions until a refresh,
  // and would fire late or early, so refresh once the height settles.
  useEffect(() => {
    const section = sectionRef.current;

    if (!section || typeof ResizeObserver === "undefined") return;

    let height = section.offsetHeight;
    let timer: number | undefined;
    const observer = new ResizeObserver(() => {
      if (section.offsetHeight === height) return;

      height = section.offsetHeight;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    });

    observer.observe(section);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <CurrencyProvider>
      <section
        ref={sectionRef}
        aria-labelledby="modern-pricing-title"
        className="px-6 py-24 sm:px-10 sm:py-32"
        id="pricing"
      >
        <div className="mx-auto max-w-6xl">
          <div
            data-pricing-header
            className="mb-12 flex flex-wrap items-end justify-between gap-6"
          >
            <div className="max-w-2xl">
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.35em] text-default-500">
                {tModern("pricing.heading")}
              </p>
              <h2
                className="font-display text-3xl font-bold sm:text-5xl"
                id="modern-pricing-title"
              >
                {t("estimator.title")}
              </h2>
              <p className="mt-4 text-default-500 sm:text-lg">
                {t("estimator.subtitle")}
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 sm:items-end">
              <CurrencySwitcher />
              <RegionNote />
              <NextLink
                className="inline-flex items-center gap-2 text-sm font-medium text-default-500 transition-colors hover:text-foreground"
                data-cursor="hover"
                href={localizePath(lng, "/pricing")}
              >
                {tModern("pricing.allPricing")}
                <span aria-hidden>→</span>
              </NextLink>
            </div>
          </div>

          <Estimator />
        </div>
      </section>
    </CurrencyProvider>
  );
}
