import { HIRING_STEPS } from "@/content/hiring";
import { HIRING, range } from "@/lib/motion";

interface HiringRailProps { step: number; progress: number; onJump: (step: number) => void }

export function HiringRail({ step, progress, onJump }: HiringRailProps) {
  const filled = Math.min(1, (step + range(progress, ...HIRING.rail)) / (HIRING_STEPS.length - 1));
  return (
    <div className="hiring-rail">
      <i style={{ transform: `scaleX(${filled})` }} />
      {HIRING_STEPS.map(({ title }, index) => (
        <button
          key={title}
          type="button"
          className={index === step ? "is-now" : index < step ? "is-done" : ""}
          aria-label={title}
          aria-current={index === step ? "step" : undefined}
          onClick={() => onJump(index)}
        >
          0{index + 1}
        </button>
      ))}
    </div>
  );
}
