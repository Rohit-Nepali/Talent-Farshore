"use client";

import { AdminError } from "@/components/admin/ui/AdminError";

export default function PanelError({ retry }: { error: unknown; retry: () => void }) {
  return <AdminError retry={retry} />;
}
