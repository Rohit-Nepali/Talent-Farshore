"use client";

import type { RefObject } from "react";
import { range, smoothstep, VEIL } from "@/lib/motion";
import { useScrollFrame } from "./useScrollFrame";

/**
 * Opens the veil from the card marked `data-veil-source` to full screen as the
 * gate scrolls by. The gate sits directly under that card and continues its
 * background until the veil covers the screen.
 */
export function useVeil(
  gateRef: RefObject<HTMLElement | null>,
  veilRef: RefObject<HTMLElement | null>,
  titleRef: RefObject<HTMLElement | null>,
) {
  useScrollFrame(() => {
    const source = document.querySelector("[data-veil-source]");
    const gate = gateRef.current;
    const veil = veilRef.current;
    const title = titleRef.current;
    if (!gate || !veil || !title || !source) return;

    // Read all layout before writing any styles.
    const vh = window.innerHeight;
    const vw = document.documentElement.clientWidth;
    const gateRect = gate.getBoundingClientRect();
    const card = source.getBoundingClientRect();

    // 0: the gate enters the screen. 1: the talent section's top is at VEIL.endsAt.
    const progress = (vh - gateRect.top) / (vh * (1 - VEIL.endsAt) + gateRect.height);
    const left = Math.max(0, card.left);
    const right = Math.max(0, vw - card.right);

    // Once the veil covers everything, the gate clears so the exit reveals only the talent section.
    gate.style.visibility = progress < VEIL.expand[1] ? "visible" : "hidden";
    gate.style.clipPath = `inset(0 ${right}px 0 ${left}px)`;

    const visible = progress > VEIL.fadeIn[0] && progress < 1;
    veil.style.visibility = visible ? "visible" : "hidden";
    if (!visible) return;

    const inset = 1 - smoothstep(range(progress, ...VEIL.expand));
    const top = Math.max(0, card.top);
    const bottom = Math.max(0, vh - card.bottom);
    const sides = [top, right, bottom, left].map((side) => `${side * inset}px`).join(" ");
    veil.style.clipPath = `inset(${sides})`;
    veil.style.opacity = String(
      Math.min(range(progress, ...VEIL.fadeIn), 1 - range(progress, ...VEIL.fadeOut)),
    );
    title.style.opacity = String(
      Math.min(range(progress, ...VEIL.titleIn), 1 - range(progress, ...VEIL.titleOut)),
    );
  });
}
