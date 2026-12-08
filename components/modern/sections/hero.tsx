"use client";

import NextImage from "next/image";
import { useRef } from "react";

import profile from "@/public/dark-profile.webp";
import { useTranslation } from "@/i18n/client";

import {
  ANY_MOTION_MEDIA,
  DESKTOP_MOTION_MEDIA,
  gsap,
  SplitText,
  useGSAP,
} from "../gsap/gsap-config";

export default function Hero({ playIntro }: { playIntro: boolean }) {
  const { t } = useTranslation("home");
  const { t: tModern } = useTranslation("modern");
  const sectionRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const rolesRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLSpanElement>(null);

  const translatedRoles = t("roles", { returnObjects: true, defaultValue: [] });
  const roles = Array.isArray(translatedRoles) ? translatedRoles : [];

  // The name entrance plays as a curtain lifts (preloader or experience
  // transition). Without a curtain the name is already on screen, so it stays
  // still instead of animating a second time. autoSplit re-splits cleanly on
  // viewport resize; "words" keeps lines from breaking mid-word.
  useGSAP(
    () => {
      if (!playIntro || !nameRef.current) return;

      const mm = gsap.matchMedia();

      mm.add(ANY_MOTION_MEDIA, () => {
        SplitText.create(nameRef.current, {
          type: "chars,words,lines",
          linesClass: "overflow-hidden",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.chars, {
              yPercent: 115,
              stagger: 0.035,
              duration: 0.9,
              ease: "power4.out",
              delay: 0.15,
            }),
        });
      });
    },
    { scope: sectionRef, dependencies: [playIntro] },
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(ANY_MOTION_MEDIA, () => {
        // Vertical role ticker.
        if (rolesRef.current && roles.length > 1) {
          const timeline = gsap.timeline({ repeat: -1, delay: 1.2 });

          roles.forEach((_, index) => {
            if (index === 0) return;
            timeline.to(rolesRef.current, {
              yPercent: (-100 / roles.length) * index,
              duration: 0.6,
              ease: "power3.inOut",
              delay: 1.6,
            });
          });
          timeline.to(rolesRef.current, {
            yPercent: 0,
            duration: 0.6,
            ease: "power3.inOut",
            delay: 1.6,
          });
        }

        if (hintRef.current) {
          gsap.fromTo(
            hintRef.current,
            { scaleY: 0, transformOrigin: "top" },
            {
              scaleY: 1,
              duration: 1.1,
              ease: "power2.inOut",
              repeat: -1,
              yoyo: true,
            },
          );
        }
      });

      mm.add(DESKTOP_MOTION_MEDIA, () => {
        if (portraitRef.current && sectionRef.current) {
          gsap.to(portraitRef.current, {
            yPercent: 14,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="modern-hero-title"
      className="relative flex min-h-svh items-center overflow-hidden px-6 pb-28 pt-20 sm:px-10 lg:pb-0"
      id="hero"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-6 lg:grid-cols-[1fr_1.4fr] lg:gap-10">
        {/* Below lg the portrait stacks above the text instead of hiding,
            which left the text alone in a full-height section. 32rem covers
            the nav offset, the gap, the text and the scroll hint's clearance
            (pb-28), so the portrait takes the rest of the screen height. */}
        <div ref={portraitRef} className="relative flex justify-center">
          <div className="relative">
            <div
              aria-hidden
              className="absolute inset-x-4 bottom-0 top-12 rounded-[3rem] bg-gradient-to-br from-violet-600/35 via-cyan-500/25 to-transparent blur-2xl"
            />
            <NextImage
              priority
              alt={t("intro.name")}
              className="relative object-contain contrast-110 drop-shadow-2xl max-lg:h-[clamp(10rem,100svh_-_32rem,22rem)] max-lg:w-auto sm:max-lg:h-[clamp(10rem,100svh_-_32rem,28rem)]"
              height={520}
              sizes="(max-width: 639px) 300px, (max-width: 1023px) 380px, 420px"
              src={profile}
              width={430}
            />
          </div>
        </div>

        <div>
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.35em] text-default-500">
            {tModern("hero.eyebrow")}
          </p>
          <h1
            ref={nameRef}
            className="font-display text-[clamp(3rem,11vw,9.5rem)] font-bold leading-[0.95] tracking-tight"
            id="modern-hero-title"
          >
            {t("intro.name")}
          </h1>

          <div
            aria-label={roles.join(", ")}
            className="mt-6 h-[2em] overflow-hidden text-xl text-default-500 sm:text-2xl"
          >
            <div ref={rolesRef}>
              {roles.map((role) => (
                <p key={role} className="flex h-[2em] items-center">
                  {role}
                </p>
              ))}
            </div>
          </div>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-default-500 sm:text-lg">
            {tModern("hero.tagline")}
          </p>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-default-400">
        {tModern("hero.scrollHint")}
        <span
          ref={hintRef}
          aria-hidden
          className="block h-10 w-px bg-default-400"
        />
      </div>
    </section>
  );
}
