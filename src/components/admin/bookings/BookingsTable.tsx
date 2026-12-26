"use client";

import { useState } from "react";
import { STATUS_LABELS } from "@/content/admin";
import { useTableSearch } from "@/hooks/useTableSearch";
import { dateTime, matches, sydneySlot } from "@/lib/admin/format";
import type { Booking, BookingStatus } from "@/lib/admin/types";
import { EmptyState } from "../ui/EmptyState";
import { NoResults } from "../ui/NoResults";
import { openRow } from "../ui/openRow";
import { StatusBadge } from "../ui/StatusBadge";
import { TableSearch } from "../ui/TableSearch";
import { BookingDialog } from "./BookingDialog";

const TONES = { NEW: "new", HANDLED: "done", CANCELLED: "off" } as const;

interface BookingsTableProps {
  bookings: Booking[];
  /** The status being filtered by, if any. */
  status: BookingStatus | undefined;
  partial: boolean;
  canHandle: boolean;
  canCancel: boolean;
}

export function BookingsTable({ bookings, status, partial, canHandle, canCancel }: BookingsTableProps) {
  const { query, setQuery, inputRef, clear } = useTableSearch();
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
      {bookings.length > 0 && (
        <TableSearch
          label="Search name, email, company or need"
          placeholder="For example, Acme"
          value={query}
          inputRef={inputRef}
          onChange={setQuery}
          onClear={clear}
          shown={shown.length}
          total={bookings.length}
          partial={partial}
        />
      )}
      <p className="admin-notice" role="status">{notice}</p>
      {bookings.length === 0 ? (
        <EmptyState
          icon="bookings"
          title={status ? `No ${STATUS_LABELS[status].toLowerCase()} bookings` : "No bookings yet"}
          text={status ? "Choose another status to see the rest." : "Call requests from the website will show here."}
        />
      ) : shown.length === 0 ? (
        <NoResults noun="bookings" query={query} partial={partial} onClear={clear} />
      ) : (
        <table className="admin-table">
          <thead>
            <tr><th>Name</th><th>Company</th><th>Call time (Sydney)</th><th>Received</th><th>Status</th></tr>
          </thead>
          <tbody>
            {shown.map((booking) => (
              <tr key={booking.id} className="is-clickable" onClick={openRow}>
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
