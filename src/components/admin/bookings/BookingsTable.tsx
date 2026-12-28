"use client";

import { useState } from "react";
import { STATUS_LABELS } from "@/content/admin";
import { TEAM_SIZES } from "@/content/booking";
import { reference, sydneySlot } from "@/lib/admin/format";
import type { Booking, BookingStatus } from "@/lib/admin/types";
import { DataRow } from "../ui/DataRow";
import { DataTable } from "../ui/DataTable";
import { DateCell } from "../ui/DateCell";
import { EmptyState } from "../ui/EmptyState";
import { SubmissionBadge } from "../ui/SubmissionBadge";
import { BookingDialog } from "./BookingDialog";

interface BookingsTableProps {
  bookings: Booking[];
  /** The status being filtered by, if any. */
  status: BookingStatus | undefined;
  canHandle: boolean;
  canCancel: boolean;
  reload: () => Promise<void>;
}

export function BookingsTable({ bookings, status, canHandle, canCancel, reload }: BookingsTableProps) {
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
        <DataTable label="Bookings" columns={["Customer", "Reference", "Company", "Call time (Sydney)", "Received", "Status"]}>
          {bookings.map((booking) => (
            <DataRow key={booking.id}>
              <td>
                <button type="button" className="admin-link" onClick={() => { setNotice(""); setOpenBooking(booking); }}>
                  {booking.name}
                </button>
                <small>{booking.email}</small>
              </td>
              <td><code>{reference(booking.id)}</code></td>
              <td>{booking.company}<small>{TEAM_SIZES[booking.teamSize]}</small></td>
              <td className="admin-table-slot">{booking.slotStart ? sydneySlot(booking.slotStart) : "Suggest times by email"}</td>
              <DateCell iso={booking.createdAt} />
              <td><SubmissionBadge status={booking.status} /></td>
            </DataRow>
          ))}
        </DataTable>
      )}
      {openBooking && (
        <BookingDialog
          // The newest copy, when a refresh brought one.
          booking={bookings.find(({ id }) => id === openBooking.id) ?? openBooking}
          canHandle={canHandle}
          canCancel={canCancel}
          reload={reload}
          onDone={finish}
          onClose={() => setOpenBooking(null)}
        />
      )}
    </>
  );
}
