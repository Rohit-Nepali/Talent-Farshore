import { toDayPercent } from "@/lib/timeZones";

interface HoursTrackProps {
  shift: { start: number; length: number };
  /** False until the section arrives; the bar then grows from its start time. */
  shown: boolean;
  specialist?: boolean;
}

/** A shift drawn on a 24-hour bar. */
export function HoursTrack({ shift, shown, specialist }: HoursTrackProps) {
  return (
    <div className="hours-track">
      <i
        className={specialist ? "is-specialist" : undefined}
        style={{ left: toDayPercent(shift.start), width: toDayPercent(shown ? shift.length : 0) }}
      />
    </div>
  );
}
