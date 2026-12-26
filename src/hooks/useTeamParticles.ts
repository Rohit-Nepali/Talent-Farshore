
"use client";

import { useEffect, type RefObject } from "react";
import { afterIntro } from "@/lib/intro";
import { clamp01, range, smoothstep } from "@/lib/motion";
import {
  buildTeamParticles,
  loadTeamSvg,
  positionAt,
  TEAM_TABLE_BREAKPOINT,
  TEAM_TABLE_SMALL_URL,
  TEAM_TABLE_URL,
  type ParticlePosition,
  type TeamParticles,
} from "@/lib/teamParticles";

/**
 * Motion configuration
 *
 * Higher SPRING_FREQUENCY = faster response.
 * Lower SPRING_FREQUENCY = more noticeable trailing inertia.
 *
 * The critically damped solution avoids artificial oscillation.
 */
const SPRING_FREQUENCY = 9.5;
const SETTLED_POSITION = 0.00008;
const SETTLED_VELOCITY = 0.0008;
const MAX_DELTA_SECONDS = 0.05;

const TAU = Math.PI * 2;

/** Photos fade in as the particle formation approaches completion. */
const PHOTO_FADE: [number, number] = [0.68, 0.92];

/**
 * Scroll-driven particle morph with velocity-based damping.
 *
 * Scroll position determines the target progress.
 * The spring system determines how the actual animation catches up.
 *
 * This allows particles to continue moving after scrolling stops,
 * gradually losing velocity until they reach their destination.
 */
export function useTeamParticles(
  sectionRef: RefObject<HTMLElement | null>,
  stageRef: RefObject<HTMLDivElement | null>,
  canvasRef: RefObject<HTMLCanvasElement | null>,
): void {
  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;

    if (!section || !stage || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMQ = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const mobileMQ = window.matchMedia(TEAM_TABLE_BREAKPOINT);

    const out: ParticlePosition = {
      x: 0,
      y: 0,
      e: 0,
    };

    let data: TeamParticles | null = null;
    let disposed = false;

    let frame = 0;
    let lastTick = 0;

    // Actual animated progress and its velocity.
    let shown = 0;
    let velocity = 0;

    // Progress determined by scroll position.
    let target = 0;

    let needsDraw = true;

    let cssW = 0;
    let cssH = 0;
    let scale = 0;
    let offX = 0;
    let offY = 0;

    /**
     * Draw the particle formation at the current progress.
     */
    const draw = (progress: number) => {
      if (!data || cssW === 0) return;

      ctx.clearRect(0, 0, cssW, cssH);

      // Preserve the original SVG colour groups and painter order.
      for (const group of data.groups) {
        ctx.fillStyle = group.color;
        ctx.beginPath();

        const end = group.start + group.count;

        for (let i = group.start; i < end; i++) {
          positionAt(data, i, progress, out);

          const finalR = data.radius[i] * scale;

          // Slightly smaller while particles are travelling.
          // Restore their exact SVG radius when fully assembled.
          const r =
            out.e >= 1
              ? finalR
              : Math.max(finalR * (0.55 + 0.45 * out.e), 0.65);

          const x = offX + out.x * scale;
          const y = offY + out.y * scale;

          if (
            x < -r ||
            x > cssW + r ||
            y < -r ||
            y > cssH + r
          ) {
            continue;
          }

          ctx.moveTo(x + r, y);
          ctx.arc(x, y, r, 0, TAU);
        }

        ctx.fill();
      }
    };

    /**
     * Portrait visibility follows the actual spring progress,
     * not the raw scroll target.
     */
    const setPhotos = (progress: number) => {
      if (reducedMQ.matches) {
        stage.style.removeProperty("--team-photo");
        stage.style.removeProperty("--team-photo-y");
        return;
      }

      const k = smoothstep(
        range(progress, PHOTO_FADE[0], PHOTO_FADE[1]),
      );

      stage.style.setProperty("--team-photo", String(k));
      stage.style.setProperty(
        "--team-photo-y",
        `${(1 - k) * 16}px`,
      );
    };

    /**
     * Resize the canvas and preserve the original SVG fitting behaviour.
     */
    const resize = () => {
      const w = stage.clientWidth;
      const h = stage.clientHeight;

      if (!w || !h) return;

      cssW = w;
      cssH = h;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!data) return;

      // Desktop: fit artwork to width.
      // Mobile: fit artwork to height.
      scale = mobileMQ.matches
        ? h / data.viewBoxH
        : w / data.viewBoxW;

      offX = (w - data.viewBoxW * scale) / 2;
      offY = (h - data.viewBoxH * scale) / 2;

      const progress = reducedMQ.matches ? 1 : shown;

      draw(progress);
      setPhotos(progress);

      needsDraw = false;
    };

    /**
     * Calculate the target progress from the section's scroll position.
     */
    const syncTarget = (): DOMRect => {
      const rect = section.getBoundingClientRect();
      const span = rect.height - window.innerHeight;

      target =
        span > 0
          ? clamp01(-rect.top / span)
          : rect.top <= 0
            ? 1
            : 0;

      return rect;
    };

    /**
     * Critically damped spring integration.
     *
     * Unlike simple interpolation, this maintains velocity.
     * Consequently, the animation continues moving after the
     * user stops scrolling.
     *
     * The analytical solution is frame-rate independent for a
     * constant target during each frame.
     */
    const updateSpring = (deltaSeconds: number) => {
      const error = shown - target;

      const omega = SPRING_FREQUENCY;
      const combined = velocity + omega * error;

      const decay = Math.exp(-omega * deltaSeconds);

      const nextError =
        (error + combined * deltaSeconds) * decay;

      const nextVelocity =
        (velocity - omega * combined * deltaSeconds) * decay;

      const nextShown = target + nextError;

      // Keep progress within the valid animation range.
      if (nextShown <= 0) {
        shown = 0;
        velocity = 0;
        return;
      }

      if (nextShown >= 1) {
        shown = 1;
        velocity = 0;
        return;
      }

      shown = nextShown;
      velocity = nextVelocity;
    };

    /**
     * Animation loop.
     *
     * Continues running while either the position or velocity
     * has not settled.
     */
    const tick = (time: number) => {
      frame = 0;

      const rect = syncTarget();

      if (!data || reducedMQ.matches) {
        lastTick = 0;
        return;
      }

      const visible =
        rect.bottom > -80 &&
        rect.top < window.innerHeight + 80;

      const deltaSeconds = lastTick
        ? Math.min(
            (time - lastTick) / 1000,
            MAX_DELTA_SECONDS,
          )
        : 1 / 60;

      lastTick = time;

      updateSpring(deltaSeconds);

      const positionError = Math.abs(target - shown);
      const speed = Math.abs(velocity);

      const settled =
        positionError < SETTLED_POSITION &&
        speed < SETTLED_VELOCITY;

      if (settled) {
        shown = target;
        velocity = 0;

        if (needsDraw && visible) {
          draw(shown);
          setPhotos(shown);
          needsDraw = false;
        }

        lastTick = 0;
        return;
      }

      if (visible) {
        draw(shown);
        setPhotos(shown);
        needsDraw = false;
      } else {
        // Do not render unnecessarily outside the viewport.
        // The spring can still progress and redraw on re-entry.
        needsDraw = true;
      }

      request();
    };

    /**
     * Schedule exactly one animation frame.
     */
    const request = () => {
      if (!frame && !disposed) {
        frame = requestAnimationFrame(tick);
      }
    };

    /**
     * Load the appropriate SVG and build its particle data.
     */
    const load = async () => {
      const url = mobileMQ.matches
        ? TEAM_TABLE_SMALL_URL
        : TEAM_TABLE_URL;

      let parsed: Awaited<ReturnType<typeof loadTeamSvg>>;

      try {
        parsed = await loadTeamSvg(url);
      } catch {
        // The CSS background SVG remains the fallback.
        return;
      }

      if (disposed) return;

      // Ignore outdated requests after a breakpoint change.
      const currentUrl = mobileMQ.matches
        ? TEAM_TABLE_SMALL_URL
        : TEAM_TABLE_URL;

      if (url !== currentUrl) return;

      data = buildTeamParticles(parsed);

      resize();
      stage.classList.add("has-particles");

      syncTarget();

      if (reducedMQ.matches) {
        shown = 1;
        velocity = 0;

        draw(1);
        setPhotos(1);

        needsDraw = false;
        return;
      }

      // Initialize at the current scroll position.
      // This prevents a formation jump on page reload or anchor navigation.
      shown = target;
      velocity = 0;

      draw(shown);
      setPhotos(shown);

      needsDraw = false;
    };

    /**
     * Scroll and resize handlers.
     */
    const onScrollOrResize = () => {
      if (reducedMQ.matches) {
        if (data) resize();
        return;
      }

      request();
    };

    /**
     * Switch between desktop and mobile artwork.
     */
    const onBreakpoint = () => {
      resize();
      void load();
      request();
    };

    /**
     * Handle reduced-motion preference changes.
     */
    const onReducedChange = () => {
      if (reducedMQ.matches) {
        cancelAnimationFrame(frame);

        frame = 0;
        lastTick = 0;
        shown = 1;
        velocity = 0;

        if (data) {
          draw(1);
          setPhotos(1);
        }

        return;
      }

      syncTarget();

      shown = target;
      velocity = 0;

      needsDraw = true;
      lastTick = 0;

      request();
    };

    const observer = new ResizeObserver(() => resize());

    observer.observe(stage);

    const cancelLoad = afterIntro(() => {
      void load();
    });

    window.addEventListener("scroll", request, {
      passive: true,
    });

    window.addEventListener("resize", onScrollOrResize);

    mobileMQ.addEventListener("change", onBreakpoint);
    reducedMQ.addEventListener("change", onReducedChange);

    return () => {
      disposed = true;

      cancelLoad();
      cancelAnimationFrame(frame);

      observer.disconnect();

      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", onScrollOrResize);

      mobileMQ.removeEventListener("change", onBreakpoint);
      reducedMQ.removeEventListener("change", onReducedChange);
    };
  }, [sectionRef, stageRef, canvasRef]);
}
