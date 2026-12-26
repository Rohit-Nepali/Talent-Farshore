import { STATUS_LABELS } from "@/content/admin";
import { hrefWith, type ListFilters } from "@/lib/admin/listFilters";
import type { BookingStatus } from "@/lib/admin/types";
import { StatFilter } from "./StatFilter";

interface SubmissionFilterProps {
  path: string;
  filters: ListFilters<BookingStatus>;
  /** Null when the API doesn't share them with this admin. */
  counts: Partial<Record<BookingStatus, number>> | null;
  statuses: BookingStatus[];
}

/** Totals by status. Choosing one keeps the search and dates. */
export function SubmissionFilter({ path, filters, counts, statuses }: SubmissionFilterProps) {
  const { q, from, to } = filters;
  const total = counts && Object.values(counts).reduce((sum, value) => sum + value, 0);
  return (
    <StatFilter
      label="Filter by status"
      items={[
        { label: "Total", value: total, href: hrefWith(path, { q, from, to }), current: !filters.status },
        ...statuses.map((status) => ({
          label: STATUS_LABELS[status],
          value: counts && (counts[status] ?? 0),
          href: hrefWith(path, { q, from, to, status }),
          current: status === filters.status,
        })),
      ]}
    />
  );
}
