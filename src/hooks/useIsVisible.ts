"use client";

import { useEffect, useState, type RefObject } from "react";

/** True while at least `threshold` of the element is on screen. */
export function useIsVisible(ref: RefObject<HTMLElement | null>, threshold: number): boolean {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, threshold]);
  return visible;
}
