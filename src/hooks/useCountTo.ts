"use client";

import { useEffect, useRef, useState } from "react";
import { clamp01, easeOutCubic } from "@/lib/motion";
import { useReducedMotion } from "./useReducedMotion";

/** Eases from the number on screen to `target` whenever it changes, and ends on it exactly. */
export function useCountTo(target: number, durationMs: number): number {
  const [value, setValue] = useState(0);
  const shown = useRef(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    const from = shown.current;
    const began = performance.now();
    const step = (time: number) => {
      const t = reduced ? 1 : clamp01((time - began) / durationMs);
      shown.current = t === 1 ? target : from + (target - from) * easeOutCubic(t);
      setValue(shown.current);
      if (t < 1) frame = requestAnimationFrame(step);
    };
    let frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, durationMs, reduced]);

  return value;
}
