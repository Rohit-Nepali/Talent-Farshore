/**
 * Scroll-driven timing from the prototype. CSS easings, loop lengths and
 * keyframes are in src/styles/motion.css.
 */

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** Progress of `v` through [from, to], clamped to 0–1. */
export const range = (v: number, from: number, to: number) =>
  clamp01((v - from) / (to - from));

export const smoothstep = (v: number) => v * v * (3 - 2 * v);
export const easeOutCubic = (v: number) => 1 - (1 - v) ** 3;

export const EASE_RISE = "cubic-bezier(.2,.8,.2,1)";
export const EASE_WIPE = "cubic-bezier(.76,0,.24,1)";

/** Weight of the scroll-driven scenes: they come to rest about 6 times this long after the scroll stops. Higher is heavier. */
export const SCROLL_SETTLE_MS = 220;

/** Header turns solid past this scroll offset (px). */
export const HEADER_SOLID_AT = 40;

export const HERO = {
  dotGap: 30,
  dotOffset: 14,
  glowRadius: 140,
  /** Pointer parallax of the two side shapes, in px. */
  parallaxX: [24, -24],
  parallaxY: 16,
} as const;

export const SERVICE_STACK = {
  /** Sticky offset of the first card, and the extra offset of each next one. */
  top: 90,
  step: 18,
} as const;

/**
 * "Meet the specialists" veil. Ranges are fractions of its progress; the height
 * of .veil-gate (talent.css) sets how much scrolling that takes.
 */
export const VEIL = {
  /** Lighter than SCROLL_SETTLE_MS: more lag would cut into the time the title is readable. */
  settleMs: 80,
  /** Where the talent section's top is when the veil is gone (viewport heights). Clears the 70px anchor offset. */
  endsAt: 0.2,
  /** Covers the card's content; finishes before `expand` does. */
  fadeIn: [0.08, 0.28],
  expand: [0.08, 0.36],
  titleIn: [0.3, 0.46],
  /** Gone before `fadeOut` starts, so it never overlaps the talent heading. */
  titleOut: [0.68, 0.8],
  fadeOut: [0.8, 1],
} as const;

/** Each pinned "work" scene finishes at 80% of its share of the scroll. */
export const WORK_SCENE_END = 0.8;

/** Fractions of one hiring step's share of the scroll. */
export const HIRING = {
  morph: [0, 0.3],
  fadeIn: [0.2, 0.35],
  scene: [0.25, 0.75],
  rail: [0.6, 1],
  /** Where a click on a step number lands. */
  jumpTo: 0.75,
  /** The first outline draws in as the section arrives (viewport heights). */
  outlineEntry: 0.6,
} as const;

/** Shared-hours total; matches the bars' transition in hours.css. */
export const HOURS_COUNT_MS = 700;

export const TALENT_FILTER_MS = 500;
export const CASE_DIALOG_MS = 550;
