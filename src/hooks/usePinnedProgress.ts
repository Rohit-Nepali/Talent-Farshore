"use client";

import type { RefObject } from "react";
import { clamp01 } from "@/lib/motion";
import { useDampedProgress } from "./useDampedProgress";

/**
 * Progress through a pinned section, from 0 up to (not including) `steps`.
 * The integer part is the active step and the fraction is how far through
 * it the reader is. It settles gradually after the scroll stops.
 */
export function usePinnedProgress(
  ref: RefObject<HTMLElement | null>,
  steps: number,
  instant = false,
): number {
  return useDampedProgress(() => {
    if (!ref.current) return null;
    const { top, height } = ref.current.getBoundingClientRect();
    return clamp01(-top / (height - window.innerHeight)) * (steps - 0.001);
  }, instant);
}
