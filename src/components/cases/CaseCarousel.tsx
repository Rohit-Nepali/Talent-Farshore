"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { CASES } from "@/content/cases";
import { useCarousel } from "@/hooks/useCarousel";
import { useGrowDialog } from "@/hooks/useGrowDialog";
import { useIsVisible } from "@/hooks/useIsVisible";
import { CaseArrows } from "./CaseArrows";
import { CaseDialog } from "./CaseDialog";
import { CaseSlide } from "./CaseSlide";
import { CaseTabs } from "./CaseTabs";

export function CaseCarousel() {
  const ref = useRef<HTMLDivElement>(null);
  const { index, run, goTo, next, previous } = useCarousel(CASES.length);
  const live = useIsVisible(ref, 0.4);
  const [opened, setOpened] = useState(CASES[0]);
  const { dialogRef, openFrom } = useGrowDialog();

  const open = (study: (typeof CASES)[number], origin: Element) => {
    // The dialog is measured on opening, so its text has to be in place first.
    flushSync(() => setOpened(study));
    openFrom(origin);
  };

  return (
    <>
      <div ref={ref} className={live ? "is-live" : undefined}>
        <div className="case-stack">
          {CASES.map((study, i) => (
            <CaseSlide key={study.client} study={study} active={i === index} onOpen={open} />
          ))}
          <CaseArrows onPrevious={previous} onNext={next} />
        </div>
        <CaseTabs active={index} run={run} onChoose={goTo} onTimerEnd={next} />
      </div>
      <CaseDialog ref={dialogRef} {...opened.dialog} />
    </>
  );
}
