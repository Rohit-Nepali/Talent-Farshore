"use client";

import { useState } from "react";
import { STATUS_LABELS } from "@/content/admin";
import { TEAM_SIZES } from "@/content/booking";
import { dateTime, reference, sydneySlot } from "@/lib/admin/format";
import type { Booking, BookingStatus } from "@/lib/admin/types";
import { EmptyState } from "../ui/EmptyState";
import { openRow } from "../ui/openRow";
import { SubmissionBadge } from "../ui/SubmissionBadge";
import { BookingDialog } from "./BookingDialog";

interface BookingsTableProps {
  bookings: Booking[];
  /** The status being filtered by, if any. */
  status: BookingStatus | undefined;
  canHandle: boolean;
  canCancel: boolean;
}

export function BookingsTable({ bookings, status, canHandle, canCancel }: BookingsTableProps) {
  const [openBooking, setOpenBooking] = useState<Booking | null>(null);
  const [notice, setNotice] = useState("");
  const finish = (message: string) => {
    setNotice(message);
    setOpenBooking(null);
  };
  return (
    <>
      <p className="admin-notice" role="status">{notice}</p>
      {bookings.length === 0 ? (
        <EmptyState
          icon="bookings"
          title={status ? `No ${STATUS_LABELS[status].toLowerCase()} bookings` : "No bookings yet"}
          text={status ? "Choose another status to see the rest." : "Call requests from the website will show here."}
        />
      ) : (
        <table className="admin-table">
          <thead>
            <tr><th>Customer</th><th>Reference</th><th>Company</th><th>Call time (Sydney)</th><th>Received</th><th>Status</th></tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.id} className="is-clickable" onClick={openRow}>
                <td>
                  <button type="button" className="admin-link" onClick={() => { setNotice(""); setOpenBooking(booking); }}>
                    {booking.name}
                  </button>
                  <small>{booking.email}</small>
                </td>
                <td data-label="Reference"><code>{reference(booking.id)}</code></td>
                <td data-label="Company"><div>{booking.company}<small>{TEAM_SIZES[booking.teamSize]}</small></div></td>
                <td data-label="Call time (Sydney)">{booking.slotStart ? sydneySlot(booking.slotStart) : "Suggest times by email"}</td>
                <td data-label="Received">{dateTime(booking.createdAt)}</td>
                <td data-label="Status"><SubmissionBadge status={booking.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {openBooking && (
        <BookingDialog
          // The newest copy, when a refresh brought one.
          booking={bookings.find(({ id }) => id === openBooking.id) ?? openBooking}
          canHandle={canHandle}
          canCancel={canCancel}
          onDone={finish}
          onClose={() => setOpenBooking(null)}
        />
      )}
    </>
  );
}
