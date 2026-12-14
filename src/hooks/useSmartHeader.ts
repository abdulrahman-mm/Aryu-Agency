"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Smart header behaviour (the premium-site standard):
 *  - scrolling DOWN  -> header slides away, content gets full screen
 *  - scrolling UP    -> header slides back instantly
 *  - near the top    -> header always visible
 *
 * To flip the direction, pass { hideOnScrollDown: false }.
 * rAF-throttled + passive listener, so it never blocks scrolling.
 */
export function useSmartHeader({
  hideOnScrollDown = true,
  topOffset = 90,
  deltaThreshold = 6,
}: {
  hideOnScrollDown?: boolean;
  topOffset?: number;
  deltaThreshold?: number;
} = {}) {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    lastY.current = window.scrollY;

    const update = () => {
      ticking.current = false;
      const y = Math.max(0, window.scrollY);
      const delta = y - lastY.current;

      setScrolled(y > 24);

      if (y <= topOffset) {
        setHidden(false);
      } else if (Math.abs(delta) > deltaThreshold) {
        const scrollingDown = delta > 0;
        setHidden(hideOnScrollDown ? scrollingDown : !scrollingDown);
      }

      if (Math.abs(delta) > deltaThreshold || y <= topOffset) {
        lastY.current = y;
      }
    };

    const onScroll = () => {
      if (!ticking.current) {
        ticking.current = true;
        window.requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [hideOnScrollDown, topOffset, deltaThreshold]);

  return { hidden, scrolled };
}
