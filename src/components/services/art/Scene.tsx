import type { ReactNode } from "react";
import { cssVars } from "@/lib/cssVars";

/** Shown for its 3s turn in the 9s product development loop. */
export function Scene({ index, children }: { index: number; children: ReactNode }) {
  return (
    <g className="sv-scene" style={cssVars({ "--delay": `${index * 3}s` })}>
      {children}
    </g>
  );
}
