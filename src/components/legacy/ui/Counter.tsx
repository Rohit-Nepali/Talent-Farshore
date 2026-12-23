"use client";

import { useInView } from "@/hooks/useInView";
import { useCountUp } from "@/components/legacy/lib/useCountUp";

/**
 * Animated number (the source's [data-count] counters): counts up the
 * first time it scrolls into view; renders the final value before that
 * and for reduced motion.
 */
export function Counter({
  value,
  decimals = 0,
  className = "",
}: {
  value: number;
  decimals?: number;
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLSpanElement>({ rootMargin: "0px 0px -15% 0px" });
  const display = useCountUp(value, decimals, inView);
  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
