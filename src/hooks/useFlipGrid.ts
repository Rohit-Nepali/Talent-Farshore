"use client";

import { useLayoutEffect, useRef, type RefObject } from "react";
import { EASE_RISE, TALENT_FILTER_MS } from "@/lib/motion";
import { useReducedMotion } from "./useReducedMotion";

/**
 * Animates a grid's children to their new places when `key` changes.
 * Call the returned `capture` just before the change.
 */
export function useFlipGrid(ref: RefObject<HTMLElement | null>, key: unknown) {
  const before = useRef<Map<Element, DOMRect | null> | null>(null);
  const reduced = useReducedMotion();

  const capture = () => {
    if (reduced || !ref.current) return;
    before.current = new Map(
      ([...ref.current.children] as HTMLElement[]).map((item) => [
        item,
        item.hidden ? null : item.getBoundingClientRect(),
      ]),
    );
  };

  useLayoutEffect(() => {
    before.current?.forEach((old, item) => {
      if ((item as HTMLElement).hidden) return;
      const now = item.getBoundingClientRect();
      item.animate(
        old
          ? [{ translate: `${old.x - now.x}px ${old.y - now.y}px` }, { translate: "0 0" }]
          : [{ opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1 }],
        { duration: TALENT_FILTER_MS, easing: EASE_RISE },
      );
    });
    before.current = null;
  }, [key]);

  return capture;
}
