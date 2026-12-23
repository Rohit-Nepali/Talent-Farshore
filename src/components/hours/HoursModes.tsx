import { HOURS_MODES, type HoursMode } from "@/content/hours";

export function HoursModes({ active, onChoose }: { active: HoursMode; onChoose: (mode: HoursMode) => void }) {
  return (
    <div className="hours-modes" role="group" aria-label="Working hours">
      {HOURS_MODES.map(({ id, label }) => (
        <button key={id} type="button" aria-pressed={id === active} onClick={() => onChoose(id)}>
          {label}
        </button>
      ))}
    </div>
  );
}
