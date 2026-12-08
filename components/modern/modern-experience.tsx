"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { QaNavigationProvider } from "@/components/contact/qa/qa-navigation";
import { EXPERIENCE_REVEAL_EVENT } from "@/components/experience-mode/experience-transition";
import type { BlogSummary } from "@/components/blogs/blogs-data";
import ProjectDrawer from "@/components/projects/project-drawer";
import type { Project } from "@/components/projects/data";
import { fontDisplay } from "@/config/fonts";
import { useTranslation } from "@/i18n/client";
import { localizePath } from "@/i18n/routing";
import type { AppLanguage } from "@/i18n/settings";
import { modernPreloaderSeenKey } from "@/lib/experience-mode";
import {
  trackModernContactCtaClick,
  trackModernPreloaderCompleted,
  trackModernProjectOpened,
} from "@/lib/analytics";

import { ScrollTrigger } from "./gsap/gsap-config";
import BackgroundGlow from "./chrome/background-glow";
import CustomCursor from "./chrome/custom-cursor";
import GrainOverlay from "./chrome/grain-overlay";
import ModernNav from "./chrome/modern-nav";
import ModernQuickMenu from "./chrome/modern-quick-menu";
import ProgressDots from "./chrome/progress-dots";
import ScrollProgress from "./chrome/scroll-progress";
import { LenisProvider, useScrollToSection } from "./hooks/use-lenis";
import { useSectionObserver } from "./hooks/use-section-observer";
import AboutStats from "./sections/about-stats";
import BlogList from "./sections/blog-list";
import ContactCta from "./sections/contact-cta";
import ExperienceTimeline from "./sections/experience-timeline";
import Hero from "./sections/hero";
import ModernFooter from "./sections/modern-footer";
import Preloader from "./sections/preloader";
import PricingEstimator from "./sections/pricing-estimator";
import ProjectsGallery from "./sections/projects-gallery";
import SkillsStack from "./sections/skills-stack";

const QaDock = dynamic(() => import("./chrome/qa-dock"), { ssr: false });

const SECTION_IDS = [
  "hero",
  "about",
  "skills",
  "experience",
  "projects",
  "pricing",
  "blog",
  "contact",
] as const;

// Runs before paint on the client; plain useEffect on the server.
const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

function ModernExperienceInner({
  lng,
  blogs,
}: {
  lng: AppLanguage;
  blogs: BlogSummary[];
}) {
  const { t: tModern } = useTranslation("modern");
  const router = useRouter();
  // The curtain is part of the server HTML, so nothing paints before it. The
  // inline script in app/[lng]/modern/page.tsx hides it before first paint
  // when it already ran this session (or motion is reduced), and the layout
  // effect below unmounts it before the first client paint.
  const [showPreloader, setShowPreloader] = useState(true);
  // The hero entrance plays once, as a curtain lifts (the preloader's, or a
  // classic-to-modern transition's). A skipped curtain means the hero was
  // already on screen: animating it again would show the intro twice.
  const [playIntro, setPlayIntro] = useState(false);
  const [isQaOpen, setIsQaOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const preloaderEvaluated = useRef(false);

  const activeId = useSectionObserver(SECTION_IDS);
  const scrollToSection = useScrollToSection();

  useIsomorphicLayoutEffect(() => {
    if (preloaderEvaluated.current) return;
    preloaderEvaluated.current = true;

    const root = document.documentElement;

    // Tells the inline script's safety timer that React took over.
    root.setAttribute("data-preloader-hydrated", "");

    let skip = root.hasAttribute("data-preloader-skip");

    try {
      skip ||= sessionStorage.getItem(modernPreloaderSeenKey) === "1";
    } catch {
      skip = true;
    }
    skip ||= window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (skip) {
      setShowPreloader(false);
      trackModernPreloaderCompleted(true);
    }
  }, []);

  // Arriving from classic: the transition overlay is the curtain here.
  useEffect(() => {
    const reveal = () => setPlayIntro(true);

    window.addEventListener(EXPERIENCE_REVEAL_EVENT, reveal);

    return () => window.removeEventListener(EXPERIENCE_REVEAL_EVENT, reveal);
  }, []);

  // Lock page scroll while the curtain is up so the user can't end up
  // mid-page when it lifts.
  useEffect(() => {
    document.body.style.overflow = showPreloader ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [showPreloader]);

  // Recalculate pinned/scrubbed positions once web fonts settle and after the
  // gallery images load in.
  useEffect(() => {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }, []);

  const handlePreloaderComplete = () => {
    try {
      sessionStorage.setItem(modernPreloaderSeenKey, "1");
    } catch {
      // Private mode: the curtain may play again on the next load.
    }
    trackModernPreloaderCompleted(false);
    setShowPreloader(false);
    ScrollTrigger.refresh();
  };

  const handleSelectProject = (project: Project) => {
    trackModernProjectOpened(project.id, project.title);
    setSelectedProject(project);
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
    setTimeout(() => setSelectedProject(null), 300);
  };

  const sections = SECTION_IDS.map((id) => ({
    id,
    label: tModern(`nav.sections.${id}`),
  }));

  return (
    <div
      // isolate creates a stacking context so the -z-10 background glow
      // paints above this div's background instead of vanishing behind it.
      className={`${fontDisplay.variable} relative isolate bg-background text-foreground`}
    >
      {showPreloader ? (
        <Preloader
          onComplete={handlePreloaderComplete}
          onReveal={() => setPlayIntro(true)}
        />
      ) : null}

      <BackgroundGlow />
      <GrainOverlay />
      <CustomCursor />
      <ScrollProgress />
      <ModernNav onScrollTop={() => scrollToSection("hero")} />
      <ProgressDots
        activeId={activeId}
        ariaLabel={tModern("nav.ariaLabel")}
        sections={sections}
        onNavigate={scrollToSection}
      />

      <main>
        <Hero playIntro={playIntro} />
        <AboutStats lng={lng} />
        <SkillsStack />
        <ExperienceTimeline lng={lng} />
        <ProjectsGallery lng={lng} onSelect={handleSelectProject} />
        <PricingEstimator lng={lng} />
        <BlogList blogs={blogs} lng={lng} />
        <ContactCta
          onAskAi={() => {
            trackModernContactCtaClick("ai");
            setIsQaOpen(true);
          }}
        />
      </main>

      <ModernFooter />

      <ModernQuickMenu
        activeId={activeId}
        sections={sections}
        onAskAi={() => setIsQaOpen(true)}
        onNavigate={scrollToSection}
      />

      <ProjectDrawer
        isOpen={isDrawerOpen}
        project={selectedProject}
        onClose={handleCloseDrawer}
      />

      {/* The whole site is one page here, so a quick link closes the dock and
          scrolls. "blogs" is the section id "blog". Services has no section
          here: it opens its own (classic) page. */}
      <QaNavigationProvider
        navigate={(section) => {
          setIsQaOpen(false);

          if (section === "services") {
            router.push(localizePath(lng, "/services"));

            return;
          }

          scrollToSection(section === "blogs" ? "blog" : section);
        }}
      >
        <QaDock isOpen={isQaOpen} language={lng} onOpenChange={setIsQaOpen} />
      </QaNavigationProvider>
    </div>
  );
}

export default function ModernExperience({
  lng,
  blogs,
}: {
  lng: AppLanguage;
  blogs: BlogSummary[];
}) {
  return (
    <LenisProvider>
      <ModernExperienceInner blogs={blogs} lng={lng} />
    </LenisProvider>
  );
}
