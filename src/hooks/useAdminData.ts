"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Loads admin data in the browser, and again whenever `load` changes, so wrap it in useCallback.
 * A newer load cancels the one before it. After a failed reload `data` keeps the last answer.
 */
export function useAdminData<T>(load: (signal: AbortSignal) => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const latest = useRef<AbortController | null>(null);

  const reload = useCallback((): Promise<void> => {
    latest.current?.abort();
    const controller = new AbortController();
    latest.current = controller;
    return load(controller.signal).then(
      (loaded) => {
        if (controller.signal.aborted) return;
        setData(loaded);
        setError(null);
      },
      (cause: unknown) => {
        if (!controller.signal.aborted) setError(cause instanceof Error ? cause.message : String(cause));
      },
    );
  }, [load]);

  useEffect(() => {
    void reload();
    return () => latest.current?.abort();
  }, [reload]);

  return { data, error, reload };
}
