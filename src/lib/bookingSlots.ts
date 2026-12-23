import { CALL, CLOSED_DATES } from "@/content/booking";
import { OFFICE } from "@/content/company";
import { offsetMinutes, wallClock } from "./timeZones";

const MINUTE = 60_000;
const DAY = 1440 * MINUTE;

/** Days and months are UTC timestamps of their first midnight, for calendar arithmetic. */
export const startOfDay = (wall: number) => Math.floor(wall / DAY) * DAY;

export function startOfMonth(wall: number, offset = 0): number {
  const date = new Date(wall);
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + offset, 1);
}

/** Every day of a month, after the number of blanks before it in a Monday-first week. */
export function monthGrid(month: number) {
  const count = (startOfMonth(month, 1) - month) / DAY;
  return {
    blanks: (new Date(month).getUTCDay() + 6) % 7,
    days: Array.from({ length: count }, (_, index) => month + index * DAY),
  };
}

/** Start times on open weekdays in office hours, from the notice period up to the horizon. */
function getSlots(now: number): number[] {
  const earliest = now + CALL.noticeHours * 60 * MINUTE;
  const today = startOfDay(wallClock(OFFICE.timeZone, now));
  const slots: number[] = [];
  for (let i = 0; i < CALL.horizonDays; i++) {
    const day = today + i * DAY;
    const date = new Date(day);
    const weekend = date.getUTCDay() % 6 === 0;
    if (weekend || CLOSED_DATES.includes(date.toISOString().slice(0, 10))) continue;
    // Clocks change on Sunday nights, so one offset holds for a whole weekday.
    const opens = day + OFFICE.opens * MINUTE;
    const offset = offsetMinutes(OFFICE.timeZone, opens - offsetMinutes(OFFICE.timeZone, opens) * MINUTE);
    for (let minute = OFFICE.opens; minute + CALL.minutes <= OFFICE.closes; minute += CALL.stepMinutes) {
      const slot = day + (minute - offset) * MINUTE;
      if (slot >= earliest) slots.push(slot);
    }
  }
  return slots;
}

/** Bookable times by day, as dated in the visitor's time zone. */
export function getSlotsByDay(now: number, timeZone: string): Map<number, number[]> {
  const days = new Map<number, number[]>();
  for (const slot of getSlots(now)) {
    const day = startOfDay(wallClock(timeZone, slot));
    days.set(day, [...(days.get(day) ?? []), slot]);
  }
  return days;
}

const format = (time: number, timeZone: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-AU", { timeZone, ...options }).format(time);

export const monthLabel = (month: number) => format(month, "UTC", { month: "long", year: "numeric" });
export const dayLabel = (day: number) => format(day, "UTC", { weekday: "long", day: "numeric", month: "long" });
export const timeLabel = (slot: number, timeZone: string) =>
  format(slot, timeZone, { hour: "numeric", minute: "2-digit" });
export const slotLabel = (slot: number, timeZone: string) =>
  format(slot, timeZone, { weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit" });

/** "Australia/Sydney" → "Sydney time". Some browsers still report Kathmandu by its old spelling. */
export const zoneLabel = (timeZone: string) =>
  `${timeZone.split("/").pop()?.replace(/_/g, " ").replace("Katmandu", "Kathmandu")} time`;

/** The time as sent to the Sydney team, with the visitor's own time when it differs. */
export function slotSummary(slot: number, timeZone: string): string {
  const sydney = `${slotLabel(slot, OFFICE.timeZone)} (${zoneLabel(OFFICE.timeZone)})`;
  const same = offsetMinutes(timeZone, slot) === offsetMinutes(OFFICE.timeZone, slot);
  return same ? sydney : `${sydney}, ${slotLabel(slot, timeZone)} (${zoneLabel(timeZone)})`;
}

export function googleCalendarLink(slot: number): string {
  const stamp = (time: number) => new Date(time).toISOString().replace(/[-:]|\.\d{3}/g, "");
  const query = new URLSearchParams({
    action: "TEMPLATE",
    text: "Farshore Talent hiring call (to be confirmed)",
    dates: `${stamp(slot)}/${stamp(slot + CALL.minutes * MINUTE)}`,
    details: `Free ${CALL.minutes}-minute hiring call with Farshore Talent. We’ll confirm the time by email.`,
  });
  return `https://calendar.google.com/calendar/render?${query}`;
}
