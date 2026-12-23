"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Animated counter (1400ms, quartic ease-out — the source's countUp).
 * Renders the final value until `active` flips, and for reduced motion.
 */
export function useCountUp(
  target: number,
  decimals: number,
  active: boolean,
): string {
  const reduced = useReducedMotion();
  const finalValue = target.toFixed(decimals);
  const [display, setDisplay] = useState(finalValue);

  useEffect(() => {
    if (!active || reduced) return;
    let raf = 0;
    const duration = 1400;
    const t0 = performance.now();
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - k, 4);
      setDisplay((target * eased).toFixed(decimals));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active, reduced, target, decimals]);

  // Before activation (and for reduced motion) the final value renders.
  if (!active || reduced) return finalValue;
  return display;
}
