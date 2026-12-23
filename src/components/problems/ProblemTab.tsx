import type { Problem } from "@/content/problems";

interface ProblemTabProps { problem: Problem; index: number; active: boolean; onSelect: () => void }

export function ProblemTab({ problem, index, active, onSelect }: ProblemTabProps) {
  return (
    <button
      type="button"
      role="tab"
      id={`problem-tab-${index}`}
      aria-controls={`problem-panel-${index}`}
      aria-selected={active}
      tabIndex={active ? 0 : -1}
      onClick={onSelect}
    >
      <small>{problem.label}</small>“{problem.quote}”
    </button>
  );
}
