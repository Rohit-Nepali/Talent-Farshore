"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import type { AdminResult } from "@/lib/admin/request";

/** Runs one change at a time, then reloads the data. Pending lasts until the new data shows. */
export function useAdminAction(reload?: () => Promise<void>) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const run = (request: () => Promise<AdminResult>, onSuccess: () => void) => {
    setError(null);
    startTransition(async () => {
      const result = await request();
      // After a failure too: the record may have been changed by someone else.
      router.refresh();
      await reload?.();
      if (result.ok) onSuccess();
      else setError(result.message);
    });
  };
  return { pending, error, run };
}
