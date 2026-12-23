"use client";

import type { RefObject } from "react";
import { clamp01, SERVICE_STACK, smoothstep } from "@/lib/motion";
import { useReducedMotion } from "./useReducedMotion";
import { useScrollFrame } from "./useScrollFrame";

/** Drives the stacking cards by setting --grow, --depth and --vw (see services.css). */
export function useServiceStack(ref: RefObject<HTMLElement | null>) {
  const reduced = useReducedMotion();

  useScrollFrame(() => {
    const stack = ref.current;
    if (!stack) return;
    const cards = [...stack.children] as HTMLElement[];
    const vh = window.innerHeight;
    stack.style.setProperty("--vw", `${document.documentElement.clientWidth}px`);

    let depth = 0;
    for (let i = cards.length - 1; i >= 0; i--) {
      const rect = cards[i].getBoundingClientRect();
      const next = cards[i + 1]?.getBoundingClientRect();
      if (next) {
        depth += clamp01(1 - (next.top - rect.top - SERVICE_STACK.step) / rect.height);
        cards[i].style.setProperty("--depth", String(depth));
      }
      const restingTop = SERVICE_STACK.top + i * SERVICE_STACK.step;
      const grow = reduced ? 1 : clamp01((vh - rect.top) / (vh - restingTop));
      cards[i].style.setProperty("--grow", smoothstep(grow).toFixed(3));
    }
  });
}
