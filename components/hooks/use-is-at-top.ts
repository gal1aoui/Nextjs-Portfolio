"use client";

import { useEffect, useState } from "react";

/**
 * True while the page sits at the very top (within `threshold` px), so a
 * header can stay transparent there and gain its background once the page
 * scrolls. rAF-throttled.
 */
export function useIsAtTop(threshold = 8) {
  const [isAtTop, setIsAtTop] = useState(true);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setIsAtTop(window.scrollY <= threshold);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [threshold]);

  return isAtTop;
}
