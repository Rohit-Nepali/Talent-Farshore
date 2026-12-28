"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import type { AdminFailure, AdminResult } from "@/lib/admin/request";

/** Sent to the window after a change, for counts outside the page that made it. */
export const ADMIN_CHANGED = "admin:changed";

/** Runs one change at a time, then reloads the data. Pending lasts until the new data shows. Without `reload`, only what the server renders is refreshed. */
export function useAdminAction(reload?: () => Promise<void>) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  /** `onFailure` returns true when it has shown the failure itself. */
  const run = (request: () => Promise<AdminResult>, onSuccess: () => void, onFailure?: (failure: AdminFailure) => boolean) => {
    setError(null);
    startTransition(async () => {
      const result = await request();
      // The navigation follows this admin's own roles, which may be what changed.
      // Not when the API gave no answer: the refresh would fail too, and replace the form with an error page.
      if (result.ok || result.status) router.refresh();
      window.dispatchEvent(new Event(ADMIN_CHANGED));
      // After a failure too: the record may have been changed by someone else.
      await reload?.();
      if (result.ok) onSuccess();
      else if (!onFailure?.(result)) setError(result.message);
    });
  };
  return { pending, error, run, clearError: () => setError(null) };
}
