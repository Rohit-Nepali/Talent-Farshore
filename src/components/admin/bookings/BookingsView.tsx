"use client";

import { useCallback } from "react";
import { BOOKING_STATUSES } from "@/content/admin";
import { useAdminData } from "@/hooks/useAdminData";
import type { ListFilters } from "@/lib/admin/listFilters";
import { readList } from "@/lib/admin/lists";
import { adminRead } from "@/lib/admin/request";
import type { Booking, BookingStatus, OverviewCounts } from "@/lib/admin/types";
import { AdminData } from "../ui/AdminData";
import { AdminError } from "../ui/AdminError";
import { FilterForm } from "../ui/FilterForm";
import { NoMatches } from "../ui/NoMatches";
import { Pager } from "../ui/Pager";
import { SubmissionFilter } from "../ui/SubmissionFilter";
import { TableSkeleton } from "../ui/TableSkeleton";
import { BookingsTable } from "./BookingsTable";

const PATH = "/admin/bookings";

interface BookingsViewProps { filters: ListFilters<BookingStatus>; canHandle: boolean; canCancel: boolean }

export function BookingsView({ filters, canHandle, canCancel }: BookingsViewProps) {
  const { status, q, from, to, cursor } = filters;
  const load = useCallback(
    (signal: AbortSignal) =>
      Promise.all([
        readList<Booking>("/bookings", { status, q, from, to, cursor }, ({ id, name, email, company, need }) => [id, name, email, company, need], signal),
        adminRead<OverviewCounts>("/overview", signal),
      ]),
    [status, q, from, to, cursor],
  );
  const state = useAdminData(load);
  const { data, last, error, reload } = state;
  if (!last) return error ? <AdminError message={error} retry={reload} /> : <TableSkeleton stats={4} tools="filters" />;

  const totals = last[1].bookings;
  const searching = Boolean(q || from || to);
  return (
    <>
      <SubmissionFilter icon="bookings" totalHint="All call requests" path={PATH} filters={filters} statuses={BOOKING_STATUSES} counts={totals && { NEW: totals.new, HANDLED: totals.handled, CANCELLED: totals.cancelled }} />
      <FilterForm path={PATH} filters={filters} searchLabel="Search reference, name, email, company or need" placeholder="For example, Acme" />
      <AdminData state={state} skeleton={<TableSkeleton />}>
        {([{ items, nextCursor }]) => searching && items.length === 0
          ? <NoMatches noun="bookings" more={nextCursor !== null} />
          : <BookingsTable bookings={items} status={status} canHandle={canHandle} canCancel={canCancel} reload={reload} />}
      </AdminData>
      <Pager path={PATH} params={{ ...filters }} nextCursor={data && data[0].nextCursor} shown={data && data[0].items.length} />
    </>
  );
}
