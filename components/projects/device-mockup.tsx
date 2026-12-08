"use client";

import type { Project } from "./data";

import Image from "next/image";
import { useState } from "react";

import { useTranslation } from "@/i18n/client";

import ProjectCover from "./project-cover";

interface DeviceMockupProps {
  project: Project;
  className?: string;
  /** `sizes` for the laptop screen and the phone screen images. */
  sizes?: { desktop: string; mobile: string };
  priority?: boolean;
}

const DEFAULT_SIZES = {
  desktop: "(max-width: 639px) 70vw, (max-width: 1023px) 35vw, 25vw",
  mobile: "(max-width: 639px) 22vw, (max-width: 1023px) 11vw, 8vw",
};

/**
 * Live captures of a project in a laptop and a phone, on a 16:9 stage so it
 * drops in wherever a cover goes. Pure CSS frames: no image assets for the
 * devices. Falls back to the plain cover when there is no desktop capture or
 * it fails to load.
 */
export default function DeviceMockup({
  project,
  className = "",
  sizes = DEFAULT_SIZES,
  priority = false,
}: DeviceMockupProps) {
  const { t } = useTranslation("projects");
  const [failed, setFailed] = useState(false);
  const desktop = project.images?.desktop;
  const mobile = project.images?.mobile;

  if (!desktop || failed) {
    return (
      <ProjectCover
        className={className}
        priority={priority}
        project={project}
      />
    );
  }

  return (
    <div
      className={`relative aspect-video overflow-hidden bg-default-100 ${className}`}
    >
      {/* Tinted stage in the project's colors. */}
      <div
        aria-hidden
        className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-25`}
      />
      <div
        aria-hidden
        className="absolute -bottom-1/2 left-1/2 h-full w-3/4 -translate-x-1/2 rounded-full bg-white/30 blur-3xl dark:bg-white/10"
      />

      {/* Laptop */}
      <div
        className={`absolute top-[9%] ${mobile ? "left-[5%] w-[70%]" : "left-[12%] w-[76%]"} transition-transform duration-500 ease-out group-hover:-translate-y-0.5 motion-reduce:transition-none`}
      >
        <div className="rounded-t-[4%_6%] bg-neutral-900 p-[1.6%] pb-[1.2%] shadow-2xl ring-1 ring-black/20">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5%] bg-neutral-800">
            <Image
              fill
              alt={t("preview.desktopAlt", { title: project.title })}
              className="object-cover object-top"
              priority={priority}
              quality={75}
              sizes={sizes.desktop}
              src={desktop}
              onError={() => setFailed(true)}
            />
          </div>
        </div>
        <div className="relative -mx-[7%] h-[0.55rem] rounded-b-lg bg-gradient-to-b from-neutral-300 to-neutral-400 shadow-lg dark:from-neutral-600 dark:to-neutral-700 sm:h-3">
          <div className="absolute left-1/2 top-0 h-1/3 w-[14%] -translate-x-1/2 rounded-b-md bg-neutral-400/80 dark:bg-neutral-800/80" />
        </div>
      </div>

      {/* Phone */}
      {mobile ? (
        <div className="absolute bottom-[5%] right-[6%] w-[21%] transition-transform duration-500 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none">
          <div className="rounded-[18%/8.5%] bg-neutral-900 p-[4.5%] shadow-2xl ring-1 ring-black/30">
            <div className="relative aspect-[540/1169] overflow-hidden rounded-[13%/6%] bg-neutral-800">
              <Image
                fill
                alt={t("preview.mobileAlt", { title: project.title })}
                className="object-cover object-top"
                priority={priority}
                quality={75}
                sizes={sizes.mobile}
                src={mobile}
              />
              <div
                aria-hidden
                className="absolute left-1/2 top-[1.6%] h-[3.2%] w-[32%] -translate-x-1/2 rounded-full bg-neutral-900"
              />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
