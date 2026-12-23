"use client";

import { useRef } from "react";
import { CASE_DIALOG_MS, EASE_WIPE } from "@/lib/motion";
import { useReducedMotion } from "./useReducedMotion";

/** A modal <dialog> that grows out of the element it was opened from. */
export function useGrowDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();

  const openFrom = (origin: Element) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const from = origin.getBoundingClientRect();
    dialog.showModal();
    if (reduced) return;
    const to = dialog.getBoundingClientRect();
    const x = from.x + from.width / 2 - to.x - to.width / 2;
    const y = from.y + from.height / 2 - to.y - to.height / 2;
    dialog.animate(
      [
        {
          transform: `translate(${x}px,${y}px) scale(${from.width / to.width},${from.height / to.height})`,
          opacity: 0.3,
        },
        { transform: "none", opacity: 1 },
      ],
      { duration: CASE_DIALOG_MS, easing: EASE_WIPE },
    );
  };
  return { dialogRef, openFrom };
}
