"use client";

import { useEffect, type RefObject } from "react";
import { afterIntro } from "@/lib/intro";
import { HERO } from "@/lib/motion";
import { useHeroPointer } from "./useHeroPointer";

function drawDots(canvas: HTMLCanvasElement, pointerX = -999, pointerY = -999) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const width = (canvas.width = canvas.clientWidth);
  const height = (canvas.height = canvas.clientHeight);
  for (let x: number = HERO.dotOffset; x < width; x += HERO.dotGap)
    for (let y: number = HERO.dotOffset; y < height; y += HERO.dotGap) {
      const glow = Math.max(0, 1 - Math.hypot(x - pointerX, y - pointerY) / HERO.glowRadius);
      context.fillStyle = `rgba(156,207,239,${0.07 + glow * 0.6})`;
      context.beginPath();
      context.arc(x, y, 1 + glow * 2, 0, 7);
      context.fill();
    }
}

/** Draws the hero's dot grid, which lights up around the pointer. */
export function useDotGrid(ref: RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let observer: ResizeObserver | undefined;
    const cancel = afterIntro(() => {
      observer = new ResizeObserver(() => drawDots(canvas));
      observer.observe(canvas);
    });
    return () => {
      cancel();
      observer?.disconnect();
    };
  }, [ref]);

  useHeroPointer(ref, ({ x, y }) => {
    if (ref.current) drawDots(ref.current, x, y);
  });
}
