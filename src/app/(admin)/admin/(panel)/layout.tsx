import { Suspense, type ReactNode } from "react";
import { AdminAccount } from "@/components/admin/layout/AdminAccount";
import { AdminNavigation } from "@/components/admin/layout/AdminNavigation";
import { AdminShell } from "@/components/admin/layout/AdminShell";

/** Not an access check: every page reads the session itself, because layouts don't re-render on navigation. */
export default function PanelLayout({ children }: { children: ReactNode }) {
  return (
    <AdminShell
      nav={<Suspense fallback={<div className="admin-nav" />}><AdminNavigation /></Suspense>}
      account={<Suspense><AdminAccount /></Suspense>}
    >
      {children}
    </AdminShell>
  );
}
