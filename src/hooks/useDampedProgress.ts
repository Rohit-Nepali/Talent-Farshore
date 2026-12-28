"use client";

import { useEffect, useEffectEvent, useState } from "react";
import { SCROLL_SETTLE_MS } from "@/lib/motion";

/** Closer than this counts as caught up. */
const SETTLED = 0.0005;
/** The frame length to assume when starting from rest. */
const FRAME_MS = 1000 / 60;

/**
 * Follows a scroll-driven value with weight: it picks up speed gently, keeps
 * moving after the scroll stops, and slows to a rest. `measure` reads the
 * value for the current scroll position, or null when there is nothing to read.
 *
 * Two easings in a row give the soft start and stop. Neither can pass its
 * target, so the result never leaves the range `measure` returns.
 */
export function useDampedProgress(
  measure: () => number | null,
  instant = false,
  settleMs: number = SCROLL_SETTLE_MS,
): number {
  const [progress, setProgress] = useState(0);
  const read = useEffectEvent(measure);
  const isInstant = useEffectEvent(() => instant);

  useEffect(() => {
    let frame = 0;
    let last = 0;
    /** Null until the first reading, which is shown as it is: a page opened halfway down shouldn't replay. */
    let lead: number | null = null;
    let at = 0;

    const tick = (time: number) => {
      frame = 0;
      const elapsed = last ? time - last : FRAME_MS;
      last = 0;
      const want = read();
      if (want === null) return;

      if (lead === null || isInstant()) {
        lead = at = want;
      } else {
        // By elapsed time, so it settles equally fast on every display.
        const share = 1 - Math.exp(-elapsed / settleMs);
        lead += (want - lead) * share;
        at += (lead - at) * share;
        if (Math.abs(want - lead) < SETTLED && Math.abs(want - at) < SETTLED) lead = at = want;
      }
      setProgress(at);
      if (at !== want || lead !== want) {
        last = time;
        request();
      }
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    request();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, [settleMs]);

  return progress;
}
