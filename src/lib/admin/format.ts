import { OFFICE } from "@/content/company";
import { slotLabel } from "@/lib/bookingSlots";
import type { RoleName } from "./types";

// Node and browsers disagree on the space before "am"/"pm", which would break hydration.
const plainSpaces = (text: string) => text.replace(/\s/g, " ");

const DATE_TIME = new Intl.DateTimeFormat("en-AU", {
  timeZone: OFFICE.timeZone,
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
});

const DATE = new Intl.DateTimeFormat("en-AU", { timeZone: OFFICE.timeZone, day: "numeric", month: "short", year: "numeric" });
const TIME = new Intl.DateTimeFormat("en-AU", { timeZone: OFFICE.timeZone, hour: "numeric", minute: "2-digit" });
const DAY = new Intl.DateTimeFormat("en-CA", { timeZone: OFFICE.timeZone, year: "numeric", month: "2-digit", day: "2-digit" });
const SHORT_DAY = new Intl.DateTimeFormat("en-AU", { timeZone: "UTC", day: "numeric", month: "short" });
const COUNT = new Intl.NumberFormat("en-AU");

/** The calendar day in Sydney, as "YYYY-MM-DD". */
export const sydneyDay = (date: Date | string) => DAY.format(new Date(date));

/** "2026-03-09" → "9 Mar". */
export const shortDay = (day: string) => plainSpaces(SHORT_DAY.format(new Date(day)));

export const roleList = (roles: RoleName[]) => roles.map((role) => role.name).join(", ") || "None";

/** Null when the admin has no picture. */
export const avatarUrl = (userId: string, version: number | null) =>
  version === null ? null : `/api/v1/admin/users/${userId}/avatar?v=${version}`;

export const count = (value: number) => COUNT.format(value);

/** The random end of a record's ID, short enough to read out. The start is a timestamp, so it repeats. */
export const reference = (id: string) => id.slice(-8).toUpperCase();

/** Sydney time, wherever the admin is. */
export const dateTime = (iso: string) => plainSpaces(DATE_TIME.format(new Date(iso)));

/** The two halves of `dateTime`, for showing one above the other. */
export const dateOnly = (iso: string) => plainSpaces(DATE.format(new Date(iso)));
export const timeOnly = (iso: string) => plainSpaces(TIME.format(new Date(iso)));

export const sydneySlot = (iso: string) => plainSpaces(slotLabel(Date.parse(iso), OFFICE.timeZone));

/** "admin.login_failed" → "Admin login failed", "passwordChanged" → "Password changed". */
export function humanize(key: string): string {
  const words = key.replace(/[._]/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

export const matches = (query: string, ...values: (string | null)[]) => {
  const needle = query.trim().toLowerCase();
  return needle === "" || values.some((value) => value?.toLowerCase().includes(needle));
};
