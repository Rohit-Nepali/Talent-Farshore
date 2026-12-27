"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Which times other visitors have not booked. If the API can't be reached every
 * time counts as free, and the API still refuses a taken one on sending.
 */
export function useAvailability(refreshMs: number) {
  const [free, setFree] = useState<Set<number> | null>(null);
  const [refused, setRefused] = useState<number[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetch("/api/v1/booking/availability", { cache: "no-store" });
        if (!response.ok) return;
        const { slots } = (await response.json()) as { slots: number[] };
        setFree(new Set(slots));
      } catch {
        // Keep the last known times.
      }
    };
    void load();
    const timer = setInterval(load, refreshMs);
    return () => clearInterval(timer);
  }, [refreshMs]);

  const isFree = useCallback((slot: number) => !refused.includes(slot) && (!free || free.has(slot)), [free, refused]);
  /** Takes out a time the API has just refused. */
  const refuse = (slot: number) => setRefused((slots) => [...slots, slot]);
  return { isFree, refuse };
}
