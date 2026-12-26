import Link from "next/link";
import { STATUS_LABELS } from "@/content/admin";
import type { BookingStatus } from "@/lib/admin/types";

interface StatusFilterProps { path: string; statuses: BookingStatus[]; current: BookingStatus | undefined }

export function StatusFilter({ path, statuses, current }: StatusFilterProps) {
  return (
    <nav className="admin-filter" aria-label="Filter by status">
      <Link href={path} aria-current={current ? undefined : "true"}>All</Link>
      {statuses.map((status) => (
        <Link key={status} href={`${path}?status=${status}`} aria-current={status === current ? "true" : undefined}>
          {STATUS_LABELS[status]}
        </Link>
      ))}
    </nav>
  );
}
