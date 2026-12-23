"use client";

import type { RefObject } from "react";
import { clamp01 } from "@/lib/motion";
import { useDampedProgress } from "./useDampedProgress";

/**
 * 0–1 as the element's top edge moves up the screen. It starts at `start`
 * and takes `length` to finish, both in viewport heights. It settles
 * gradually after the scroll stops.
 */
export function useEntryProgress(
  ref: RefObject<HTMLElement | null>,
  start: number,
  length: number,
): number {
  return useDampedProgress(() => {
    if (!ref.current) return null;
    const vh = window.innerHeight;
    const { top } = ref.current.getBoundingClientRect();
    return clamp01((start * vh - top) / (length * vh));
  });
}
