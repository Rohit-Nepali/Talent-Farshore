"use client";

import { AdminError } from "@/components/admin/ui/AdminError";

/** Catches failures in the panel's own sidebar and header. */
export default function AdminRootError({ retry }: { error: unknown; retry: () => void }) {
  return <AdminError retry={retry} />;
}
