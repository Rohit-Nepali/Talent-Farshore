"use client";

import { useRef } from "react";
import { HIRING_STEPS } from "@/content/hiring";
import { useEntryProgress } from "@/hooks/useEntryProgress";
import { usePinnedProgress } from "@/hooks/usePinnedProgress";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { HIRING } from "@/lib/motion";
import { HiringArt } from "./HiringArt";
import { HiringRail } from "./HiringRail";
import { HiringText } from "./HiringText";
import { Reveal } from "../ui/Reveal";

/** Pinned five-step process; the outline morphs from step to step on scroll. */
export function HiringProcess() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const position = usePinnedProgress(ref, HIRING_STEPS.length, reduced);
  const entry = useEntryProgress(ref, HIRING.outlineEntry, HIRING.outlineEntry);
  const step = Math.floor(position);
  const progress = position - step;

  const jumpTo = (target: number) => {
    const section = ref.current;
    if (!section) return;
    const distance = section.offsetHeight - window.innerHeight;
    const share = (target + HIRING.jumpTo) / HIRING_STEPS.length;
    window.scrollTo({ top: section.offsetTop + distance * share, behavior: reduced ? "instant" : "smooth" });
  };

  return (
    <section ref={ref} id="how" className="hiring">
      <div className="hiring-stick">
        <div className="wrap">
          <Reveal as="h2" className="hiring-title">
            From call to a <br />
            settled <span className="text-accent">team member</span>
          </Reveal>
          <p className="hiring-intro">
            Every hire follows the same path. Timing depends on the role and the candidate’s notice
            period, and we’ll give you an estimate on the call.
          </p>
          <HiringRail step={step} progress={progress} onJump={jumpTo} />
          <div className="hiring-body">
            <HiringText step={step} />
            <HiringArt step={step} progress={progress} entry={entry} still={reduced} />
          </div>
        </div>
      </div>
    </section>
  );
}
