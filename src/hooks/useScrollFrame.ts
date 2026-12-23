"use client";

import { useEffect, useEffectEvent } from "react";

/** Runs `onFrame` once on mount, then at most once per frame on scroll and resize. */
export function useScrollFrame(onFrame: () => void) {
  const run = useEffectEvent(onFrame);

  useEffect(() => {
    let frame = 0;
    const request = () => {
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0;
          run();
        });
    };
    request();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);
}
