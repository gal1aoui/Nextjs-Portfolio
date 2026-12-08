"use client";

import { createContext, useContext, type ReactNode } from "react";

/**
 * Sections the assistant can send a visitor to. The classic and modern
 * experiences reach them very differently — separate routes vs. scrolling one
 * page — so each provides its own navigator and the shared chat UI just asks
 * for "take me to projects".
 *
 * Deliberately GSAP-free: this file is imported by the classic bundle, and
 * only `components/modern/` may pull in GSAP.
 */
export const QA_SECTIONS = [
  "contact",
  "services",
  "pricing",
  "projects",
  "blogs",
  "skills",
] as const;

export type QaSection = (typeof QA_SECTIONS)[number];

export function isQaSection(value: string): value is QaSection {
  return (QA_SECTIONS as readonly string[]).includes(value);
}

const QaNavigationContext = createContext<
  ((section: QaSection) => void) | null
>(null);

export function QaNavigationProvider({
  navigate,
  children,
}: {
  navigate: (section: QaSection) => void;
  children: ReactNode;
}) {
  return (
    <QaNavigationContext.Provider value={navigate}>
      {children}
    </QaNavigationContext.Provider>
  );
}

/** Null when the chat is rendered outside a provider; chips then stay inert. */
export function useQaNavigation() {
  return useContext(QaNavigationContext);
}
