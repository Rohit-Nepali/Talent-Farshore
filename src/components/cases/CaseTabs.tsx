import { CASES } from "@/content/cases";

interface CaseTabsProps {
  active: number;
  /** Changes on every move; restarts the active tab's timer bar. */
  run: number;
  onChoose: (index: number) => void;
  onTimerEnd: () => void;
}

export function CaseTabs({ active, run, onChoose, onTimerEnd }: CaseTabsProps) {
  return (
    <div className="case-tabs">
      {CASES.map(({ client }, index) => {
        const isActive = index === active;
        return (
          <button
            key={client}
            type="button"
            className={isActive ? "is-now" : ""}
            aria-current={isActive || undefined}
            onClick={() => onChoose(index)}
          >
            {client}
            <i key={isActive ? run : "idle"} onAnimationEnd={onTimerEnd} />
          </button>
        );
      })}
    </div>
  );
}
