import { adminGet } from "@/lib/admin/api";
import { dateTime, humanize } from "@/lib/admin/format";
import type { AuditLog, CursorPage } from "@/lib/admin/types";
import { ActorName } from "../audit-logs/ActorName";

export async function RecentActivity() {
  const { items } = await adminGet<CursorPage<AuditLog>>("/audit-logs?limit=8");
  return (
    <div>
      <h2>Recent activity</h2>
      {items.length === 0 ? (
        <p className="muted">Nothing yet. Sign-ins and changes will show here.</p>
      ) : (
        <ul className="admin-activity">
          {items.map((log) => (
            <li key={log.id}>
              <strong>{humanize(log.action)}</strong>
              <ActorName log={log} />
              <time dateTime={log.createdAt}>{dateTime(log.createdAt)}</time>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
