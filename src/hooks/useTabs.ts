"use client";

import { useRef, useState, type KeyboardEvent } from "react";

const STEP: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };

/** Selected tab, with arrow, Home and End keys (WAI-ARIA tabs pattern). */
export function useTabs(count: number) {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  const onKeyDown = (event: KeyboardEvent) => {
    const next =
      event.key === "Home" ? 0
      : event.key === "End" ? count - 1
      : event.key in STEP ? (active + STEP[event.key] + count) % count
      : null;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    listRef.current?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus();
  };
  return { active, setActive, listRef, onKeyDown };
}
