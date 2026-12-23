"use client";

import { useEffect, useEffectEvent, type RefObject } from "react";
import { useReducedMotion } from "./useReducedMotion";

export interface HeroPointer { x: number; y: number; width: number; height: number }

/** Pointer position inside the `.hero` around `ref`. Off for reduced motion. */
export function useHeroPointer(
  ref: RefObject<Element | null>,
  onMove: (pointer: HeroPointer) => void,
) {
  const reduced = useReducedMotion();
  const notify = useEffectEvent(onMove);

  useEffect(() => {
    const hero = ref.current?.closest<HTMLElement>(".hero");
    if (!hero || reduced) return;
    const move = (event: PointerEvent) => {
      const { left, top, width, height } = hero.getBoundingClientRect();
      notify({ x: event.clientX - left, y: event.clientY - top, width, height });
    };
    hero.addEventListener("pointermove", move);
    return () => hero.removeEventListener("pointermove", move);
  }, [ref, reduced]);
}
