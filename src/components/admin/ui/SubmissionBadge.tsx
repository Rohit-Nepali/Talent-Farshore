import { STATUS_LABELS } from "@/content/admin";
import type { BookingStatus } from "@/lib/admin/types";
import { StatusBadge } from "./StatusBadge";

const TONES = { NEW: "new", HANDLED: "done", CANCELLED: "off" } as const;

/** The status of a booking or an application. */
export function SubmissionBadge({ status }: { status: BookingStatus }) {
  return <StatusBadge tone={TONES[status]}>{STATUS_LABELS[status]}</StatusBadge>;
}
