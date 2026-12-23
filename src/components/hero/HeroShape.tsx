"use client";

import { useRef, type ReactNode } from "react";
import { useHeroPointer } from "@/hooks/useHeroPointer";
import { HERO } from "@/lib/motion";

interface HeroShapeProps {
  side: "left" | "right";
  children: ReactNode;
}

/** One half of the large logo artwork, with pointer parallax. */
export function HeroShape({ side, children }: HeroShapeProps) {
  const ref = useRef<SVGSVGElement>(null);
  const strength = HERO.parallaxX[side === "left" ? 0 : 1];

  useHeroPointer(ref, ({ x, y, width, height }) => {
    if (!ref.current) return;
    ref.current.style.translate = `${(x / width - 0.5) * strength}px ${(y / height - 0.5) * HERO.parallaxY}px`;
  });

  return (
    <svg ref={ref} className={`hero-shape hero-shape-${side}`} viewBox="0 0 200 300" aria-hidden="true">
      {children}
    </svg>
  );
}
