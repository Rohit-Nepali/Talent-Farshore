import type { City, HoursMode } from "@/content/hours";

const DAY = 1440;
const NINE_AM = 540;
const FIVE_PM = 1020;
const SHIFT = 480;

const formatters = new Map<string, Intl.DateTimeFormat>();

/** The clock time in `timeZone`, to the minute, as a UTC timestamp that can be used for date arithmetic. */
export function wallClock(timeZone: string, time: Date | number): number {
  let formatter = formatters.get(timeZone);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hourCycle: "h23",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
    });
    formatters.set(timeZone, formatter);
  }
  const parts = Object.fromEntries(
    formatter.formatToParts(time).map(({ type, value }) => [type, Number(value)]),
  );
  return Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute);
}

/** Minutes ahead of UTC in `timeZone` at `now`, daylight saving included. */
export function offsetMinutes(timeZone: string, now: Date | number): number {
  return (wallClock(timeZone, now) - wallClock("UTC", now)) / 60_000;
}

const wrapDay = (minutes: number) => (minutes + DAY) % DAY;

/** Minutes since midnight as "9 am" or "9:45 am". */
export function formatTime(minutes: number): string {
  const m = wrapDay(minutes);
  const hour = Math.floor(m / 60);
  const rest = m % 60 ? `:${String(m % 60).padStart(2, "0")}` : "";
  return `${hour % 12 || 12}${rest} ${hour < 12 ? "am" : "pm"}`;
}

/** Everything the time-zone section shows, in minutes of the client's day. */
export function getSharedDay(city: City, mode: HoursMode, now: Date) {
  const cityOffset = offsetMinutes(`Australia/${city}`, now);
  const nepalOffset = offsetMinutes("Asia/Kathmandu", now);
  const gap = cityOffset - nepalOffset;

  const start = { australian: NINE_AM, hybrid: 420 + gap, nepal: NINE_AM + gap }[mode];
  const end = start + SHIFT;

  return {
    shift: { start, length: Math.min(SHIFT, DAY - start) },
    shiftLabel: `${formatTime(start - gap)} – ${formatTime(end - gap)}`,
    sharedHours: Math.max(0, Math.min(end, FIVE_PM) - Math.max(start, NINE_AM)) / 60,
  };
}

export const CLIENT_SHIFT = { start: NINE_AM, length: SHIFT };
export const toDayPercent = (minutes: number) => `${(minutes / DAY) * 100}%`;

interface OfficeHours { timeZone: string; opens: number; closes: number }

/** Local time at the office, and whether it is open (weekdays only). */
export function getOfficeStatus({ timeZone, opens, closes }: OfficeHours, now: Date) {
  const local = new Date(now.toLocaleString("en-US", { timeZone }));
  const minutes = local.getHours() * 60 + local.getMinutes();
  const weekday = local.getDay() % 6 !== 0;
  return { time: formatTime(minutes), open: weekday && minutes >= opens && minutes < closes };
}
