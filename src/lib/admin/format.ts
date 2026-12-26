import { OFFICE } from "@/content/company";
import { slotLabel } from "@/lib/bookingSlots";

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

/** Sydney time, wherever the admin is. */
export const dateTime = (iso: string) => plainSpaces(DATE_TIME.format(new Date(iso)));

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
