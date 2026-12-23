"use client";

import { PROBLEMS } from "@/content/problems";
import { useTabs } from "@/hooks/useTabs";
import { ProblemPanel } from "./ProblemPanel";
import { ProblemTab } from "./ProblemTab";

/** Tabs beside a panel on wide screens; every panel in a stack on small ones. */
export function ProblemTabs() {
  const { active, setActive, listRef, onKeyDown } = useTabs(PROBLEMS.length);
  return (
    <div className="problems">
      <div
        ref={listRef}
        className="problem-tabs"
        role="tablist"
        aria-label="Hiring problems"
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
      >
        {PROBLEMS.map((problem, index) => (
          <ProblemTab
            key={problem.label}
            problem={problem}
            index={index}
            active={index === active}
            onSelect={() => setActive(index)}
          />
        ))}
      </div>
      <div className="problem-panels">
        {PROBLEMS.map((problem, index) => (
          <ProblemPanel key={problem.label} problem={problem} index={index} active={index === active} />
        ))}
      </div>
    </div>
  );
}
