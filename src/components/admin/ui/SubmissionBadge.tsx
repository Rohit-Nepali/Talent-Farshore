import { STATUS_LABELS, STATUS_STYLES } from "@/content/admin";
import type { BookingStatus } from "@/lib/admin/types";
import { StatusBadge } from "./StatusBadge";

/** The status of a booking or an application. */
export function SubmissionBadge({ status }: { status: BookingStatus }) {
  const { icon, tone } = STATUS_STYLES[status];
  return <StatusBadge tone={tone} icon={icon}>{STATUS_LABELS[status]}</StatusBadge>;
}
