"use client";

import { OFFICE } from "@/content/company";
import { useNow } from "@/hooks/useNow";
import { getOfficeStatus } from "@/lib/timeZones";

const REFRESH_MS = 30_000;

export function OfficeStatus() {
  const now = useNow(REFRESH_MS);
  if (!now) return "Sydney time";
  const { time, open } = getOfficeStatus(OFFICE, now);
  return (
    <span className={`office-status ${open ? "is-open" : ""}`}>
      {time} in Sydney, {open ? "in" : "outside"} office hours
    </span>
  );
}
