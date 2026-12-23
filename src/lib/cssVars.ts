import type { CSSProperties } from "react";

/** Typed inline custom properties: cssVars({ "--delay": "1s" }). */
export const cssVars = (vars: Record<`--${string}`, string | number>) =>
  vars as CSSProperties;
