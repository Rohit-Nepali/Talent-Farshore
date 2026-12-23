import type { ReactNode } from "react";
import { easeOutCubic, range } from "@/lib/motion";

interface MoveProps {
  progress: number;
  /** Part of the scene during which this plays. */
  during: [number, number];
  /** Starting offset; it always ends in place. */
  x?: number;
  y?: number;
  fade?: [number, number];
  children: ReactNode;
}

/** Scroll-driven group: slides into place and fades. */
export function Move({ progress, during, x = 0, y = 0, fade = [0, 1], children }: MoveProps) {
  const t = easeOutCubic(range(progress, ...during));
  return (
    <g
      opacity={fade[0] + (fade[1] - fade[0]) * t}
      transform={`translate(${x * (1 - t)} ${y * (1 - t)})`}
    >
      {children}
    </g>
  );
}
