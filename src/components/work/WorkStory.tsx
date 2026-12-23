"use client";

import { useRef } from "react";
import { WORK_STEPS } from "@/content/work";
import { usePinnedProgress } from "@/hooks/usePinnedProgress";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { WORK_SCENE_END } from "@/lib/motion";
import { WorkScene } from "./WorkScene";
import { WorkSteps } from "./WorkSteps";

/** Pinned story: scrolling plays three scenes from shortlist to handover. */
export function WorkStory() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const position = usePinnedProgress(ref, WORK_STEPS.length, reduced);
  const active = Math.floor(position);
  const progress = reduced ? 1 : Math.min(1, (position - active) / WORK_SCENE_END);

  return (
    <section ref={ref} id="work" className="work" aria-labelledby="work-heading">
      <div className="work-stick">
        <div className="wrap">
          <WorkSteps active={active} />
          <WorkScene active={active} progress={progress} />
        </div>
      </div>
    </section>
  );
}
