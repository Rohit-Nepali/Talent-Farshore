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
import { DetailRow } from "../ui/DetailRow";
import { SubmissionBadge } from "../ui/SubmissionBadge";

interface BookingDialogProps {
  booking: Booking;
  canHandle: boolean;
  canCancel: boolean;
  reload: () => Promise<void>;
  onDone: (message: string) => void;
  onClose: () => void;
}

export function BookingDialog({ booking, canHandle, canCancel, reload, onDone, onClose }: BookingDialogProps) {
  const { pending, error, run } = useAdminAction(reload);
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
        <DetailRow icon="inbox" label="Status"><SubmissionBadge status={status} /></DetailRow>
        <DetailRow icon="hash" label="Reference"><code>{reference(id)}</code></DetailRow>
        <DetailRow icon="calendarClock" label="Call time">{slotStart ? slotSummary(Date.parse(slotStart), booking.timeZone) : "None chosen. Suggest times by email."}</DetailRow>
        <DetailRow icon="mail" label="Email"><a href={`mailto:${booking.email}`}>{booking.email}</a></DetailRow>
        <DetailRow icon="building" label="Company">{booking.company}, {TEAM_SIZES[booking.teamSize]}</DetailRow>
        <DetailRow icon="clipboardList" label="What they need">{booking.need}</DetailRow>
        <DetailRow icon="bookings" label="Preferred start">{START_TIMES[booking.startPref]}</DetailRow>
        <DetailRow icon="clock" label="Received">{dateTime(booking.createdAt)}</DetailRow>
        {booking.handledAt && <DetailRow icon="circleCheck" label="Handled">{dateTime(booking.handledAt)}</DetailRow>}
        {booking.cancelledAt && <DetailRow icon="circleX" label="Cancelled">{dateTime(booking.cancelledAt)}</DetailRow>}
      </dl>
      {error && <p className="admin-error" role="alert">{error}</p>}
      {(showHandle || showCancel) && (
        <div className="admin-dialog-foot">
          {showHandle && <Button icon="check" label="Mark as handled" loading={pending} onClick={markHandled} />}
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
          {showHandle && <p className="muted">Mark as handled once you’ve dealt with this request.{slotStart && " The call time stays reserved."}</p>}
        </div>
      )}
    </AdminDialog>
  );
}
