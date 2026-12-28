"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Load<T> = (signal: AbortSignal) => Promise<T>;

export interface AdminDataState<T> {
  /** The answer to the current `load`, or null while there is none. */
  data: T | null;
  /** The newest answer, even if it was to an earlier `load`. */
  last: T | null;
  /** Why the current `load` failed. After a failed reload `data` keeps the answer before it. */
  error: string | null;
  reload: () => Promise<void>;
}

/** Loads admin data in the browser, and again whenever `load` changes, so wrap it in useCallback. A newer load cancels the one before it. */
export function useAdminData<T>(load: Load<T>): AdminDataState<T> {
  const [answer, setAnswer] = useState<{ load: Load<T>; data: T } | null>(null);
  const [failure, setFailure] = useState<{ load: Load<T>; message: string } | null>(null);
  const latest = useRef<AbortController | null>(null);

  const reload = useCallback((): Promise<void> => {
    latest.current?.abort();
    const controller = new AbortController();
    latest.current = controller;
    return load(controller.signal).then(
      (data) => {
        if (controller.signal.aborted) return;
        setAnswer({ load, data });
        setFailure(null);
      },
      (cause: unknown) => {
        if (!controller.signal.aborted) setFailure({ load, message: cause instanceof Error ? cause.message : String(cause) });
      },
    );
  }, [load]);

  useEffect(() => {
    void reload();
    return () => latest.current?.abort();
  }, [reload]);

  return {
    data: answer?.load === load ? answer.data : null,
    last: answer && answer.data,
    error: failure?.load === load ? failure.message : null,
    reload,
  };
}
