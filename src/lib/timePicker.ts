import { CALL } from "@/content/booking";
import { wallClock } from "./timeZones";

/** The picker only ever offers times from a day's bookable slots (see bookingSlots.ts). */
export type TimeColumnId = "hour" | "minute" | "period";
export type TimeDraft = Partial<Record<TimeColumnId, string>>;
type TimeOption = Record<TimeColumnId, string> & { slot: number };

const twoDigits = (value: number) => String(value).padStart(2, "0");

export const TIME_COLUMNS: { id: TimeColumnId; label: string; values: string[] }[] = [
  { id: "hour", label: "Hour", values: Array.from({ length: 12 }, (_, index) => twoDigits(index + 1)) },
  {
    id: "minute",
    label: "Minute",
    values: Array.from({ length: 60 / CALL.stepMinutes }, (_, index) => twoDigits(index * CALL.stepMinutes)),
  },
  { id: "period", label: "AM/PM", values: ["AM", "PM"] },
];

/** The hour decides which minutes and AM/PM are left, so it is settled first. */
const PRIORITY: TimeColumnId[] = ["hour", "period", "minute"];

/** A slot as the visitor reads it on a 12-hour clock. */
export function toTimeOption(slot: number, timeZone: string): TimeOption {
  const wall = new Date(wallClock(timeZone, slot));
  const hour = wall.getUTCHours();
  return {
    slot,
    hour: twoDigits(hour % 12 || 12),
    minute: twoDigits(wall.getUTCMinutes()),
    period: hour < 12 ? "AM" : "PM",
  };
}

const matching = (options: TimeOption[], draft: TimeDraft) =>
  options.filter((option) => PRIORITY.every((id) => draft[id] === undefined || option[id] === draft[id]));

/** The values of a column that lead to a bookable time. Minutes and AM/PM follow the chosen hour. */
export function availableValues(options: TimeOption[], draft: TimeDraft, id: TimeColumnId): Set<string> {
  const left = id === "hour" ? options : matching(options, { hour: draft.hour });
  return new Set(left.map((option) => option[id]));
}

/** Sets one column, drops choices that no longer fit it, and fills in any with a single answer left. */
export function pickValue(options: TimeOption[], draft: TimeDraft, id: TimeColumnId, value: string): TimeDraft {
  let next: TimeDraft = { [id]: value };
  for (const other of PRIORITY) {
    const kept = { ...next, [other]: next[other] ?? draft[other] };
    if (matching(options, kept).length > 0) next = kept;
  }
  for (const other of PRIORITY) {
    const left = new Set(matching(options, next).map((option) => option[other]));
    if (left.size === 1) next[other] = [...left][0];
  }
  return next;
}

/** The slot of a complete choice. */
export function findSlot(options: TimeOption[], draft: TimeDraft): number | undefined {
  return PRIORITY.every((id) => draft[id] !== undefined) ? matching(options, draft)[0]?.slot : undefined;
}
