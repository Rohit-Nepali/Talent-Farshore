import Link from "next/link";
import { AdminIcon } from "@/components/icons/AdminIcon";
import { STATUS_LABELS } from "@/content/admin";
import { count } from "@/lib/admin/format";
import type { OverviewCounts } from "@/lib/admin/types";

/** The total, and how it splits by status. */
export function BookingsCard({ counts }: { counts: NonNullable<OverviewCounts["bookings"]> }) {
  const parts = [
    { status: "NEW", value: counts.new },
    { status: "HANDLED", value: counts.handled },
    { status: "CANCELLED", value: counts.cancelled },
  ] as const;
  const total = parts.reduce((sum, { value }) => sum + value, 0);
  return (
    <div className="admin-panel admin-bookings-card">
      <Link href="/admin/bookings" className="admin-stat">
        <span className="admin-stat-label"><span className="admin-chip"><AdminIcon name="bookings" /></span>Total bookings</span>
        <strong>{count(total)}</strong>
      </Link>
      {total > 0 && (
        <div className="admin-share" aria-hidden="true">
          {parts.map(({ status, value }) => value > 0 && <i key={status} className={`is-${status.toLowerCase()}`} style={{ flexGrow: value }} />)}
        </div>
      )}
      <ul>
        {parts.map(({ status, value }) => (
          <li key={status}>
            <Link href={`/admin/bookings?status=${status}`}>
              <i className={`is-${status.toLowerCase()}`} aria-hidden="true" />
              {STATUS_LABELS[status]}
              <strong>{count(value)}</strong>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
