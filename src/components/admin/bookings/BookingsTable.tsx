"use client";

import { useState } from "react";
import { STATUS_LABELS } from "@/content/admin";
import { dateTime, matches, sydneySlot } from "@/lib/admin/format";
import type { Booking } from "@/lib/admin/types";
import { EmptyState } from "../ui/EmptyState";
import { StatusBadge } from "../ui/StatusBadge";
import { TableSearch } from "../ui/TableSearch";
import { BookingDialog } from "./BookingDialog";

const TONES = { NEW: "new", HANDLED: "done", CANCELLED: "off" } as const;

interface BookingsTableProps { bookings: Booking[]; partial: boolean; canHandle: boolean; canCancel: boolean }

export function BookingsTable({ bookings, partial, canHandle, canCancel }: BookingsTableProps) {
  const [query, setQuery] = useState("");
  const [openBooking, setOpenBooking] = useState<Booking | null>(null);
  const [notice, setNotice] = useState("");
  const shown = bookings.filter((booking) =>
    matches(query, booking.name, booking.email, booking.company, booking.need),
  );
  const finish = (message: string) => {
    setNotice(message);
    setOpenBooking(null);
  };
  return (
    <>
      <TableSearch label="Search name, email, company or need" value={query} onChange={setQuery} shown={shown.length} total={bookings.length} partial={partial} />
      <p className="admin-notice" role="status">{notice}</p>
      {shown.length === 0 ? (
        <EmptyState title="No bookings match" text="Try another status or a shorter search." />
      ) : (
        <table className="admin-table">
          <thead>
            <tr><th>Name</th><th>Company</th><th>Call time (Sydney)</th><th>Received</th><th>Status</th></tr>
          </thead>
          <tbody>
            {shown.map((booking) => (
              <tr key={booking.id}>
                <td>
                  <button type="button" className="admin-link" onClick={() => { setNotice(""); setOpenBooking(booking); }}>
                    {booking.name}
                  </button>
                </td>
                <td data-label="Company">{booking.company}</td>
                <td data-label="Call time (Sydney)">{booking.slotStart ? sydneySlot(booking.slotStart) : "Suggest times by email"}</td>
                <td data-label="Received">{dateTime(booking.createdAt)}</td>
                <td data-label="Status"><StatusBadge tone={TONES[booking.status]}>{STATUS_LABELS[booking.status]}</StatusBadge></td>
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
