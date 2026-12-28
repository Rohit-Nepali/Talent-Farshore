"use client";

import { useEffectEvent, useLayoutEffect, type RefObject } from "react";
import { clamp01, range, smoothstep, VEIL } from "@/lib/motion";
import { useDampedProgress } from "./useDampedProgress";
import { useScrollFrame } from "./useScrollFrame";

/**
 * Opens the veil from the card marked `data-veil-source` to full screen as the
 * gate scrolls by. The gate sits directly under that card and continues its
 * background until the veil covers the screen.
 *
 * It arrives with some weight but leaves with the scroll itself, so a fast
 * scroll or a jump link never leaves it hanging over another section.
 */
export function useVeil(
  gateRef: RefObject<HTMLElement | null>,
  veilRef: RefObject<HTMLElement | null>,
  titleRef: RefObject<HTMLElement | null>,
) {
  /** 0: the gate enters the screen. 1: the talent section's top is at VEIL.endsAt. */
  const measure = () => {
    if (!gateRef.current) return null;
    const vh = window.innerHeight;
    const { top, height } = gateRef.current.getBoundingClientRect();
    return clamp01((vh - top) / (vh * (1 - VEIL.endsAt) + height));
  };
  const damped = useDampedProgress(measure, false, VEIL.settleMs);

  const draw = () => {
    const source = document.querySelector("[data-veil-source]");
    const gate = gateRef.current;
    const veil = veilRef.current;
    const title = titleRef.current;
    const live = measure();
    if (!gate || !veil || !title || !source || live === null) return;

    // Read all layout before writing any styles.
    const vh = window.innerHeight;
    const vw = document.documentElement.clientWidth;
    const card = source.getBoundingClientRect();

    const left = Math.max(0, card.left);
    const right = Math.max(0, vw - card.right);

    // Once the veil covers everything, the gate clears so the exit reveals only the talent section.
    gate.style.visibility = Math.min(live, damped) < VEIL.expand[1] ? "visible" : "hidden";
    gate.style.clipPath = `inset(0 ${right}px 0 ${left}px)`;

    const visible = live > VEIL.fadeIn[0] && live < 1;
    veil.style.visibility = visible ? "visible" : "hidden";
    if (!visible) return;

    const inset = 1 - smoothstep(range(damped, ...VEIL.expand));
    const top = Math.max(0, card.top);
    const bottom = Math.max(0, vh - card.bottom);
    const sides = [top, right, bottom, left].map((side) => `${side * inset}px`).join(" ");
    veil.style.clipPath = `inset(${sides})`;
    // The lower of the two: whichever is further out decides.
    const fade = (fadeIn: readonly [number, number], fadeOut: readonly [number, number]) =>
      String(Math.min(...[live, damped].flatMap((p) => [range(p, ...fadeIn), 1 - range(p, ...fadeOut)])));
    veil.style.opacity = fade(VEIL.fadeIn, VEIL.fadeOut);
    title.style.opacity = fade(VEIL.titleIn, VEIL.titleOut);
  };

  useScrollFrame(draw);
  const redraw = useEffectEvent(draw);
  useLayoutEffect(() => redraw(), [damped]);
}
