import Link from "next/link";
import { useAdminData } from "@/hooks/useAdminData";
import { adminRead } from "@/lib/admin/request";
import type { AuditLog, CursorPage } from "@/lib/admin/types";
import { ActivityList } from "../ui/ActivityList";
import { AdminData } from "../ui/AdminData";
import { TableSkeleton } from "../ui/TableSkeleton";

const load = (signal: AbortSignal) => adminRead<CursorPage<AuditLog>>("/audit-logs?limit=8", signal);

export function RecentActivity() {
  const state = useAdminData(load);
  return (
    <section className="admin-panel" aria-labelledby="recent-activity">
      <div className="admin-panel-head">
        <h2 id="recent-activity">Recent activity</h2>
        <Link href="/admin/audit-logs" className="admin-link">View all</Link>
      </div>
      <AdminData state={state} skeleton={<TableSkeleton />}>
        {({ items }) => items.length === 0
          ? <p className="admin-panel-empty muted">Nothing yet. Sign-ins and changes will show here.</p>
          : <ActivityList logs={items} />}
      </AdminData>
    </section>
  );
}
