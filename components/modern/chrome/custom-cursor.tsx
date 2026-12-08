"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { gsap } from "../gsap/gsap-config";

/** Root class that hides the native pointer (styles/globals.css). */
const HIDE_NATIVE_CURSOR_CLASS = "custom-cursor";

const INTERACTIVE_SELECTOR = [
  "a",
  "button",
  "label",
  "select",
  "summary",
  "[role='button']",
  "[role='option']",
  "[data-cursor='hover']",
].join(", ");

/**
 * Desktop cursor that replaces the native one: a dot that tracks the pointer
 * exactly and a ring that trails it, growing over interactive elements.
 * Touch screens and reduced-motion visitors keep the native cursor. It renders
 * in a portal above every overlay (modals, drawers, the preloader, the quick
 * menu) so the pointer never disappears behind one.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () =>
      setEnabled(finePointer.matches && !reducedMotion.matches);

    update();
    finePointer.addEventListener("change", update);
    reducedMotion.addEventListener("change", update);

    return () => {
      finePointer.removeEventListener("change", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const dot = dotRef.current;
    const ring = ringRef.current;

    if (!dot || !ring) return;

    const root = document.documentElement;

    root.classList.add(HIDE_NATIVE_CURSOR_CLASS);

    // The dot is the pointer now, so it follows without easing; the ring
    // keeps its trailing ease.
    const setDotX = gsap.quickSetter(dot, "x", "px");
    const setDotY = gsap.quickSetter(dot, "y", "px");
    const ringX = gsap.quickTo(ring, "x", {
      duration: 0.4,
      ease: "power3.out",
    });
    const ringY = gsap.quickTo(ring, "y", {
      duration: 0.4,
      ease: "power3.out",
    });
    let isVisible = false;

    const show = (x: number, y: number) => {
      if (isVisible) return;
      isVisible = true;
      // Start the ring under the pointer instead of trailing in from 0,0.
      gsap.set(ring, { x, y });
      gsap.to([dot, ring], { opacity: 1, duration: 0.2, overwrite: "auto" });
    };

    const hide = () => {
      isVisible = false;
      gsap.to([dot, ring], { opacity: 0, duration: 0.2, overwrite: "auto" });
    };

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      show(event.clientX, event.clientY);
      setDotX(event.clientX);
      setDotY(event.clientY);
      ringX(event.clientX);
      ringY(event.clientY);
    };

    const isInteractive = (target: EventTarget | null) =>
      target instanceof Element &&
      Boolean(target.closest(INTERACTIVE_SELECTOR));

    const handleOver = (event: PointerEvent) => {
      if (isInteractive(event.target)) {
        gsap.to(ring, { scale: 2, duration: 0.25, ease: "power2.out" });
      }
    };

    const handleOut = (event: PointerEvent) => {
      if (isInteractive(event.target)) {
        gsap.to(ring, { scale: 1, duration: 0.25, ease: "power2.out" });
      }
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerover", handleOver, { passive: true });
    window.addEventListener("pointerout", handleOut, { passive: true });
    // Leaving the window hides it; the next move brings it back in place.
    root.addEventListener("mouseleave", hide);
    window.addEventListener("blur", hide);

    return () => {
      root.classList.remove(HIDE_NATIVE_CURSOR_CLASS);
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerover", handleOver);
      window.removeEventListener("pointerout", handleOut);
      root.removeEventListener("mouseleave", hide);
      window.removeEventListener("blur", hide);
    };
  }, [enabled]);

  if (!enabled) return null;

  // White under mix-blend-difference inverts whatever is beneath, so the
  // pointer reads on light and dark surfaces alike. (The theme's foreground
  // would vanish in light mode: difference with near-black changes nothing.)
  return createPortal(
    <>
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-0 mix-blend-difference"
      />
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/50 opacity-0 mix-blend-difference"
      />
    </>,
    document.body,
  );
}
