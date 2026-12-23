"use client";

import { useEffect, useState } from "react";

/** The time the page was opened, or a live time when `refreshMs` is given. Null until mounted, so prerendered HTML never holds a stale time. */
export function useNow(refreshMs?: number): Date | null {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setNow(new Date()));
    const timer = refreshMs ? setInterval(() => setNow(new Date()), refreshMs) : undefined;
    return () => {
      cancelAnimationFrame(frame);
      clearInterval(timer);
    };
  }, [refreshMs]);
  return now;
}
