import Link from "next/link";
import { adminGet } from "@/lib/admin/api";
import type { AuditLog, CursorPage } from "@/lib/admin/types";
import { ActivityList } from "../ui/ActivityList";

export async function RecentActivity() {
  const { items } = await adminGet<CursorPage<AuditLog>>("/audit-logs?limit=8");
  return (
    <section className="admin-panel" aria-labelledby="recent-activity">
      <div className="admin-panel-head">
        <h2 id="recent-activity">Recent activity</h2>
        <Link href="/admin/audit-logs" className="admin-link">View all</Link>
      </div>
      {items.length === 0
        ? <p className="admin-panel-empty muted">Nothing yet. Sign-ins and changes will show here.</p>
        : <ActivityList logs={items} />}
    </section>
  );
}
