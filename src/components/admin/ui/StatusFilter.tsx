import Link from "next/link";
import { STATUS_LABELS } from "@/content/admin";
import type { BookingStatus } from "@/lib/admin/types";

interface StatusFilterProps {
  path: string;
  statuses: BookingStatus[];
  current: BookingStatus | undefined;
  /** Null when the API doesn't share them with this admin. */
  counts: Partial<Record<BookingStatus, number>> | null;
}

export function StatusFilter({ path, statuses, current, counts }: StatusFilterProps) {
  const total = counts && Object.values(counts).reduce((sum, count) => sum + count, 0);
  return (
    <nav className="admin-filter" aria-label="Filter by status">
      <Link href={path} aria-current={current ? undefined : "true"}>
        All {total !== null && <span>{total}</span>}
      </Link>
      {statuses.map((status) => (
        <Link key={status} href={`${path}?status=${status}`} aria-current={status === current ? "true" : undefined}>
          {STATUS_LABELS[status]} {counts && <span>{counts[status] ?? 0}</span>}
        </Link>
      ))}
    </nav>
  );
}
