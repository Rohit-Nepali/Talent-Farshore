import type { getSharedDay } from "@/lib/timeZones";

/** Null until the page has mounted and the current time is known. */
export type SharedDay = ReturnType<typeof getSharedDay> | null;
