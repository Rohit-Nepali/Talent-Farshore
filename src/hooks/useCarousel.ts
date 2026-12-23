"use client";

import { useState } from "react";

/** Looping index. `run` changes on every move, so choosing the current item restarts its timer. */
export function useCarousel(length: number) {
  const [{ index, run }, setState] = useState({ index: 0, run: 0 });
  const goTo = (next: number) =>
    setState((state) => ({ index: (next + length) % length, run: state.run + 1 }));
  return { index, run, goTo, next: () => goTo(index + 1), previous: () => goTo(index - 1) };
}
