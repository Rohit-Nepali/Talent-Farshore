import { HOURS_MODES, type HoursMode } from "@/content/hours";

/** All notes share one grid cell, so they cross-fade and the panel keeps its height. */
export function HoursNote({ mode }: { mode: HoursMode }) {
  return (
    <div className="hours-note">
      {HOURS_MODES.map(({ id, note }) => (
        <p key={id} className={id === mode ? "is-now" : undefined}>
          {note}
        </p>
      ))}
    </div>
  );
}
