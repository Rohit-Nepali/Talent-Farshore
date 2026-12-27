"use client";

import { START_TIMES, TEAM_SIZES } from "@/content/booking";
import { useAdminAction } from "@/hooks/useAdminAction";
import { dateTime, reference, sydneySlot } from "@/lib/admin/format";
import { adminRequest } from "@/lib/admin/request";
import type { Booking } from "@/lib/admin/types";
import { slotSummary } from "@/lib/bookingSlots";
import { AdminDialog } from "../ui/AdminDialog";
import { Button } from "../ui/Button";
import { ConfirmAction } from "../ui/ConfirmAction";
import { SubmissionBadge } from "../ui/SubmissionBadge";

interface BookingDialogProps {
  booking: Booking;
  canHandle: boolean;
  canCancel: boolean;
  onDone: (message: string) => void;
  onClose: () => void;
}

export function BookingDialog({ booking, canHandle, canCancel, onDone, onClose }: BookingDialogProps) {
  const { pending, error, run } = useAdminAction();
  const { id, name, slotStart, status } = booking;
  const showHandle = canHandle && status === "NEW";
  const showCancel = canCancel && status !== "CANCELLED";

  const markHandled = () =>
    run(() => adminRequest("PATCH", `/bookings/${id}`, { status: "HANDLED" }), () => onDone(`${name}’s booking is marked as handled.`));
  const cancel = () =>
    run(() => adminRequest("POST", `/bookings/${id}/cancel`), () => onDone(`${name}’s booking is cancelled.`));

  return (
    <AdminDialog title={name} onClose={onClose}>
      <dl className="admin-details">
        <div><dt>Status</dt><dd><SubmissionBadge status={status} /></dd></div>
        <div><dt>Reference</dt><dd><code>{reference(id)}</code></dd></div>
        <div><dt>Call time</dt><dd>{slotStart ? slotSummary(Date.parse(slotStart), booking.timeZone) : "None chosen. Suggest times by email."}</dd></div>
        <div><dt>Email</dt><dd><a href={`mailto:${booking.email}`}>{booking.email}</a></dd></div>
        <div><dt>Company</dt><dd>{booking.company}, {TEAM_SIZES[booking.teamSize]}</dd></div>
        <div><dt>What they need</dt><dd>{booking.need}</dd></div>
        <div><dt>Preferred start</dt><dd>{START_TIMES[booking.startPref]}</dd></div>
        <div><dt>Received</dt><dd>{dateTime(booking.createdAt)}</dd></div>
        {booking.handledAt && <div><dt>Handled</dt><dd>{dateTime(booking.handledAt)}</dd></div>}
        {booking.cancelledAt && <div><dt>Cancelled</dt><dd>{dateTime(booking.cancelledAt)}</dd></div>}
      </dl>
      {error && <p className="admin-error" role="alert">{error}</p>}
      {(showHandle || showCancel) && (
        <div className="admin-dialog-foot">
          {showHandle && (
            <div>
              <Button icon="check" label="Mark as handled" loading={pending} onClick={markHandled} />
              <p className="muted">You’ve dealt with this request.{slotStart && " The call time stays reserved."}</p>
            </div>
          )}
          {showCancel && (
            <ConfirmAction
              label="Cancel booking"
              labelIcon="close"
              confirmLabel="Yes, cancel booking"
              confirmIcon="close"
              keepLabel="Keep booking"
              keepIcon="arrowLeft"
              pending={pending}
              onConfirm={cancel}
            >
              {slotStart && <>This frees {sydneySlot(slotStart)} for someone else. </>}
              It can’t be undone, and {name} won’t be told automatically, so email them yourself.
            </ConfirmAction>
          )}
        </div>
      )}
    </AdminDialog>
  );
}
