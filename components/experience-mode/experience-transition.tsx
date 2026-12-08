"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { useTranslation } from "@/i18n/client";
import {
  modernPreloaderSeenKey,
  type ExperienceMode,
} from "@/lib/experience-mode";

import { ClassicScene, ModernScene } from "./transition-scenes";

/** Fired when the overlay starts lifting off the destination page. */
export const EXPERIENCE_REVEAL_EVENT = "experience-transition:reveal";

/** The overlay fully covers the page before the route changes underneath. */
const COVER_MS = 550;
/** Long enough for the clock to read; counted from the click. */
const MIN_VISIBLE_MS = 1500;
/** Without motion there is no clock animation to wait for. */
const MIN_VISIBLE_REDUCED_MS = 600;
/** Safety net if the destination never renders. */
const FALLBACK_MS = 8000;

interface ActiveTransition {
  id: number;
  target: ExperienceMode;
  pathname: string;
  startedAt: number;
  minVisibleMs: number;
}

interface ExperienceTransitionValue {
  /** Covers the screen with the target's scene, then navigates to href. */
  navigateToExperience: (target: ExperienceMode, href: string) => void;
}

const ExperienceTransitionContext = createContext<ExperienceTransitionValue>({
  navigateToExperience: () => {},
});

export function useExperienceTransition() {
  return useContext(ExperienceTransitionContext);
}

const trimSlash = (path: string) =>
  path.length > 1 ? path.replace(/\/+$/, "") : path;

/**
 * Lives in the language layout, above both experiences, so the overlay stays
 * on screen while one experience unmounts and the other mounts.
 */
export function ExperienceTransitionProvider({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const reducedMotion = Boolean(useReducedMotion());
  const [active, setActive] = useState<ActiveTransition | null>(null);
  const activeRef = useRef<ActiveTransition | null>(null);
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  };

  const finish = useCallback(() => {
    clearTimers();
    activeRef.current = null;
    setActive(null);
    window.dispatchEvent(new Event(EXPERIENCE_REVEAL_EVENT));
  }, []);

  const navigateToExperience = useCallback(
    (target: ExperienceMode, href: string) => {
      if (activeRef.current) return;

      const next: ActiveTransition = {
        id: Date.now(),
        target,
        pathname: trimSlash(new URL(href, window.location.origin).pathname),
        startedAt: performance.now(),
        minVisibleMs: reducedMotion ? MIN_VISIBLE_REDUCED_MS : MIN_VISIBLE_MS,
      };

      activeRef.current = next;
      setActive(next);

      // The transition is the intro: the modern page skips its preloader.
      if (target === "modern") {
        try {
          window.sessionStorage.setItem(modernPreloaderSeenKey, "1");
        } catch {
          // Storage unavailable: the preloader may play after the transition.
        }
      }

      router.prefetch(href);
      timers.current.push(
        window.setTimeout(
          () => router.push(href),
          reducedMotion ? 150 : COVER_MS,
        ),
        window.setTimeout(finish, FALLBACK_MS),
      );
    },
    [finish, reducedMotion, router],
  );

  // The destination rendered: reveal it once the clock had its moment.
  useEffect(() => {
    const current = activeRef.current;

    if (!current || trimSlash(pathname) !== current.pathname) return;

    const elapsed = performance.now() - current.startedAt;

    timers.current.push(
      window.setTimeout(finish, Math.max(0, current.minVisibleMs - elapsed)),
    );
  }, [finish, pathname]);

  useEffect(() => clearTimers, []);

  const value = useMemo(
    () => ({ navigateToExperience }),
    [navigateToExperience],
  );

  return (
    <ExperienceTransitionContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {active ? (
          <TransitionOverlay
            key={active.id}
            reducedMotion={reducedMotion}
            target={active.target}
          />
        ) : null}
      </AnimatePresence>
    </ExperienceTransitionContext.Provider>
  );
}

function TransitionOverlay({
  target,
  reducedMotion,
}: {
  target: ExperienceMode;
  reducedMotion: boolean;
}) {
  const { t } = useTranslation("modern");
  const isModern = target === "modern";

  // Classic opens like a clock face from the center and fades away; modern
  // wipes down like a screen refreshing and lifts off the same way.
  const motionProps = reducedMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
      }
    : isModern
      ? {
          initial: { clipPath: "inset(0% 0% 100% 0%)" },
          animate: { clipPath: "inset(0% 0% 0% 0%)" },
          exit: { clipPath: "inset(100% 0% 0% 0%)" },
        }
      : {
          initial: { clipPath: "circle(0% at 50% 50%)" },
          animate: { clipPath: "circle(75% at 50% 50%)" },
          exit: { opacity: 0 },
        };

  return (
    <motion.div
      {...motionProps}
      data-experience-transition
      aria-live="polite"
      className="fixed inset-0 z-[9995]"
      role="status"
      transition={{
        duration: reducedMotion ? 0.2 : 0.55,
        ease: [0.76, 0, 0.24, 1],
      }}
    >
      <span className="sr-only">
        {t(isModern ? "transition.toModern" : "transition.toClassic")}
      </span>
      {isModern ? (
        <ModernScene
          description={t("gate.modern.description")}
          label={t("gate.modern.label")}
          reducedMotion={reducedMotion}
        />
      ) : (
        <ClassicScene
          description={t("gate.classic.description")}
          label={t("gate.classic.label")}
          reducedMotion={reducedMotion}
        />
      )}
    </motion.div>
  );
}
