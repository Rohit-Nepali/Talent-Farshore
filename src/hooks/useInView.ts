"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

interface UseInViewOptions {
  /** IntersectionObserver rootMargin; the source used the same default. */
  rootMargin?: string;
  threshold?: number;
}

/**
 * Becomes true (once) when the element enters the viewport, and also when
 * the element has been scrolled past without ever intersecting (fast
 * scroll, anchor jump, reload halfway down) — the backstop from the
 * source's reveal system. Immediately true for reduced motion and when
 * IntersectionObserver is unavailable.
 */
export function useInView<T extends HTMLElement = HTMLDivElement>(
  options: UseInViewOptions = {},
): { ref: React.RefObject<T | null>; inView: boolean } {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  const reduced = useReducedMotion();
  const { rootMargin = "0px 0px -8% 0px", threshold = 0 } = options;

  useEffect(() => {
    if (inView) return;
    const el = ref.current;
    if (!el || reduced || !("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }

    let ticking = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setInView(true);
      },
      { threshold, rootMargin },
    );
    observer.observe(el);

    const checkPassed = () => {
      ticking = false;
      if (el.getBoundingClientRect().bottom < 0) setInView(true);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(checkPassed);
      }
    };
    checkPassed();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [inView, reduced, rootMargin, threshold]);

  return { ref, inView };
}
