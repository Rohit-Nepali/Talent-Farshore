import type { MouseEvent } from "react";

/** Lets a click anywhere in a row press its .admin-link button, which stays the keyboard's way in. */
export function openRow(event: MouseEvent<HTMLTableRowElement>) {
  const onControl = event.target instanceof Element && event.target.closest("a, button");
  if (onControl || window.getSelection()?.toString()) return;
  const button = event.currentTarget.querySelector<HTMLButtonElement>(".admin-link");
  // Focused first, so closing the dialog returns here.
  button?.focus({ preventScroll: true });
  button?.click();
}
