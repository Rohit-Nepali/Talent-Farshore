import { BOOKING_STATUSES } from "@/content/admin";
import { can, getOverview, getSession } from "@/lib/admin/api";
import { listFilters } from "@/lib/admin/listFilters";
import { readList } from "@/lib/admin/lists";
import type { Booking, ListParams } from "@/lib/admin/types";
import { AccessDenied } from "../ui/AccessDenied";
import { FilterForm } from "../ui/FilterForm";
import { NoMatches } from "../ui/NoMatches";
import { Pager } from "../ui/Pager";
import { SubmissionFilter } from "../ui/SubmissionFilter";
import { BookingsTable } from "./BookingsTable";

const PATH = "/admin/bookings";

export async function Bookings({ searchParams }: { searchParams: Promise<ListParams> }) {
  const session = await getSession();
  if (!can(session, "bookings.read")) return <AccessDenied />;
  const filters = listFilters(await searchParams, BOOKING_STATUSES);
  const [{ items, nextCursor }, { bookings: totals }] = await Promise.all([
    readList<Booking>("/bookings", filters, ({ id, name, email, company, need }) => [id, name, email, company, need]),
    getOverview(),
  ]);
  const searching = Boolean(filters.q || filters.from || filters.to);
  return (
    <>
      <SubmissionFilter icon="bookings" totalHint="All call requests" path={PATH} filters={filters} statuses={BOOKING_STATUSES} counts={totals && { NEW: totals.new, HANDLED: totals.handled, CANCELLED: totals.cancelled }} />
      <FilterForm path={PATH} filters={filters} searchLabel="Search reference, name, email, company or need" placeholder="For example, Acme" />
      {searching && items.length === 0
        ? <NoMatches noun="bookings" more={nextCursor !== null} />
        : <BookingsTable bookings={items} status={filters.status} canHandle={can(session, "bookings.update")} canCancel={can(session, "bookings.cancel")} />}
      <Pager path={PATH} params={{ ...filters }} nextCursor={nextCursor} shown={items.length} />
    </>
  );
}
