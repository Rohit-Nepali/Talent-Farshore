import type { SVGProps } from "react";

interface BoxProps extends SVGProps<SVGRectElement> {
  /** x, y, width, height */
  at: [number, number, number, number];
  /** Fill and stroke style, see .work-art in work.css. */
  tone: "panel" | "outline" | "guide" | "soft" | "dark" | "key" | "key-line" | "key-fill";
  r?: number;
}

export function Box({ at: [x, y, width, height], tone, r = 2, ...rest }: BoxProps) {
  return <rect x={x} y={y} width={width} height={height} rx={r} className={tone} {...rest} />;
}
