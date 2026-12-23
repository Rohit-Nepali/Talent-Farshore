"use client";

import { useRef } from "react";
import { useDotGrid } from "@/hooks/useDotGrid";

export function HeroDots() {
  const ref = useRef<HTMLCanvasElement>(null);
  useDotGrid(ref);
  return <canvas ref={ref} className="hero-dots" aria-hidden="true" />;
}
