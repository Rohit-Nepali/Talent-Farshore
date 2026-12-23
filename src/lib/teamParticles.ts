/**
 * Source data and particle field for the team-table scroll morph.
 *
 * `team-table.svg` is already a dot illustration: each of its paths is one
 * stroke colour/width holding many `M x y h0` zero-length segments, which
 * render as round dots. So the SVG coordinates, colours and dot sizes are
 * reused verbatim as particle targets — the fully assembled frame matches
 * the original SVG exactly, at any size (everything is generated in viewBox
 * space and only scaled at draw time).
 */

import { clamp01 } from "./motion";

/** Desktop art (wide) and phone art (recomposed), as used by company.css. */
export const TEAM_TABLE_URL = "/assets/about/team-table.svg";
export const TEAM_TABLE_SMALL_URL = "/assets/about/team-table-small.svg";
/** Matches the ≤560px rules in styles/company.css. */
export const TEAM_TABLE_BREAKPOINT = "(max-width: 560px)";

export interface TeamSvgGroup {
  color: string;
  strokeWidth: number;
  /** Flattened [x0, y0, x1, y1, …] dot centres, viewBox-relative. */
  points: Float32Array;
}

export interface ParsedTeamSvg {
  viewBoxW: number;
  viewBoxH: number;
  groups: TeamSvgGroup[];
}

/** Particle data in structure-of-arrays form, laid out in SVG path order. */
export interface TeamParticles {
  viewBoxW: number;
  viewBoxH: number;
  count: number;
  groups: { color: string; start: number; count: number }[];
  /** Target centre (the SVG point). */
  tx: Float32Array;
  ty: Float32Array;
  /** Scattered origin the particle flies in from. */
  ox: Float32Array;
  oy: Float32Array;
  /** Quadratic Bézier control point, bowed off the straight line. */
  cx: Float32Array;
  cy: Float32Array;
  /** Scroll-progress window [delay, delay + span] this particle moves in. */
  delay: Float32Array;
  span: Float32Array;
  /** Final dot radius in viewBox units (stroke-width / 2, as in the SVG). */
  radius: Float32Array;
}

const POINT = /M(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)h0/g;

/** Parses a team-table SVG into per-path groups of dot centres. */
export function parseTeamSvg(text: string): ParsedTeamSvg {
  const vb = /viewBox="(-?[\d.]+)\s+(-?[\d.]+)\s+([\d.]+)\s+([\d.]+)"/.exec(text);
  if (!vb) throw new Error("team-table.svg: missing viewBox");
  const vbX = Number(vb[1]);
  const vbY = Number(vb[2]);
  const viewBoxW = Number(vb[3]);
  const viewBoxH = Number(vb[4]);

  const groups: TeamSvgGroup[] = [];
  for (const match of text.matchAll(/<path\b[^>]*>/g)) {
    const tag = match[0];
    const color = /stroke="([^"]+)"/.exec(tag)?.[1];
    const strokeWidth = Number(/stroke-width="([\d.]+)"/.exec(tag)?.[1]);
    const d = /\sd="([^"]*)"/.exec(tag)?.[1];
    if (!color || !(strokeWidth > 0) || !d) continue;
    const coords: number[] = [];
    POINT.lastIndex = 0;
    for (const p of d.matchAll(POINT)) {
      coords.push(Number(p[1]) - vbX, Number(p[2]) - vbY);
    }
    if (coords.length > 0) {
      groups.push({ color, strokeWidth, points: Float32Array.from(coords) });
    }
  }
  if (groups.length === 0) throw new Error("team-table.svg: no particle paths found");
  return { viewBoxW, viewBoxH, groups };
}

/** mulberry32: tiny deterministic PRNG, so the field is stable across frames/resizes. */
function mulberry32(seed: number): () => number {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Builds the particle field for a parsed SVG. Each particle gets a scattered
 * origin (mostly a local offset from its target, some wide-uniform), a
 * Bézier control point bowed perpendicular to its path, and a staggered
 * progress window — so flight paths, start times and speeds all differ,
 * while every particle still lands exactly on its SVG point at progress 1.
 */
export function buildTeamParticles(parsed: ParsedTeamSvg): TeamParticles {
  const { viewBoxW: W, viewBoxH: H, groups } = parsed;
  const count = groups.reduce((sum, g) => sum + g.points.length / 2, 0);

  const data: TeamParticles = {
    viewBoxW: W,
    viewBoxH: H,
    count,
    groups: [],
    tx: new Float32Array(count),
    ty: new Float32Array(count),
    ox: new Float32Array(count),
    oy: new Float32Array(count),
    cx: new Float32Array(count),
    cy: new Float32Array(count),
    delay: new Float32Array(count),
    span: new Float32Array(count),
    radius: new Float32Array(count),
  };

  let i = 0;
  for (const group of groups) {
    const start = i;
    const radius = group.strokeWidth / 2;
    for (let k = 0; k < group.points.length; k += 2, i++) {
      const x = group.points[k];
      const y = group.points[k + 1];
      const rng = mulberry32(0x9e3779b9 ^ Math.imul(i + 1, 0x85ebca6b));

      let ox: number;
      let oy: number;
      if (rng() < 0.72) {
        // Local scatter: nearby origin, wider sideways than tall.
        const angle = rng() * Math.PI * 2;
        const dist = (0.07 + Math.pow(rng(), 1.7) * 0.45) * W;
        ox = x + Math.cos(angle) * dist;
        oy = y + Math.sin(angle) * dist * 0.55;
      } else {
        // Wide scatter across (and beyond) the stage.
        ox = -0.12 * W + rng() * 1.24 * W;
        oy = -0.38 * H + rng() * 1.76 * H;
      }

      const dx = x - ox;
      const dy = y - oy;
      const dist = Math.hypot(dx, dy) || 1;
      const ux = dx / dist;
      const uy = dy / dist;
      // Bow the path sideways (perpendicular) plus a little along-track, so
      // no two particles travel the same curve.
      const bow = (rng() * 2 - 1) * Math.min(dist * 0.32, W * 0.16);
      const along = (rng() * 2 - 1) * dist * 0.08;

      // Stagger: starts skew early, every window ends by progress 1. The
      // Float32 rounding below can nudge the sum past 1, so trim it back —
      // positionAt relies on delay+span ≤ 1 to land exactly at p = 1.
      const delay = Math.fround(Math.pow(rng(), 1.4) * 0.5);
      let span = Math.fround(0.42 + rng() * 0.35);
      if (delay + span > 1) span = Math.fround(1 - delay);
      if (delay + span > 1) span = Math.fround(span * (1 - 1e-6));

      data.tx[i] = x;
      data.ty[i] = y;
      data.ox[i] = ox;
      data.oy[i] = oy;
      data.cx[i] = ox + dx * 0.5 - uy * bow + ux * along;
      data.cy[i] = oy + dy * 0.5 + ux * bow + uy * along;
      data.delay[i] = delay;
      data.span[i] = span;
      data.radius[i] = radius;
    }
    data.groups.push({ color: group.color, start, count: i - start });
  }
  return data;
}

/** Quintic ease with zero velocity at both ends; input clamped to 0–1. */
export const smootherstep = (v: number): number => {
  const t = clamp01(v);
  return t * t * t * (t * (t * 6 - 15) + 10);
};

export interface ParticlePosition {
  x: number;
  y: number;
  /** Eased local progress (0 = scattered, 1 = landed). */
  e: number;
}

/** Position of particle `i` at overall scroll progress `p`, in viewBox units. */
export function positionAt(
  data: TeamParticles,
  i: number,
  p: number,
  out: ParticlePosition,
): ParticlePosition {
  // Snap to exactly 1 past the window end (Float32 delay+span can fall a
  // hair short of 1), so landed particles sit exactly on their SVG point.
  const e = p >= data.delay[i] + data.span[i] ? 1 : smootherstep((p - data.delay[i]) / data.span[i]);
  const m = 1 - e;
  out.x = m * m * data.ox[i] + 2 * m * e * data.cx[i] + e * e * data.tx[i];
  out.y = m * m * data.oy[i] + 2 * m * e * data.cy[i] + e * e * data.ty[i];
  out.e = e;
  return out;
}

const cache = new Map<string, Promise<ParsedTeamSvg>>();

/** Fetches and parses an SVG once per URL (shared across mounts). */
export function loadTeamSvg(url: string): Promise<ParsedTeamSvg> {
  let pending = cache.get(url);
  if (!pending) {
    pending = fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`team-table.svg: HTTP ${res.status} for ${url}`);
        return res.text();
      })
      .then(parseTeamSvg);
    cache.set(url, pending);
    // Don't cache failures — a later mount should be able to retry.
    pending.catch(() => cache.delete(url));
  }
  return pending;
}
