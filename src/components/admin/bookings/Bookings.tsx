import { BOOKING_STATUSES } from "@/content/admin";
import { adminGet, can, getSession } from "@/lib/admin/api";
import { listQuery } from "@/lib/admin/listQuery";
import type { Booking, CursorPage, ListParams } from "@/lib/admin/types";
import { AccessDenied } from "../ui/AccessDenied";
import { Pager } from "../ui/Pager";
import { StatusFilter } from "../ui/StatusFilter";
import { BookingsTable } from "./BookingsTable";

const PATH = "/admin/bookings";

export async function Bookings({ searchParams }: { searchParams: Promise<ListParams> }) {
  const session = await getSession();
  if (!can(session, "bookings.read")) return <AccessDenied />;
  const { status, cursor, query } = listQuery(await searchParams, BOOKING_STATUSES);
  const { items, nextCursor } = await adminGet<CursorPage<Booking>>(`/bookings?${query}`);
  return (
    <>
      <StatusFilter path={PATH} statuses={BOOKING_STATUSES} current={status} />
      <BookingsTable
        bookings={items}
        partial={Boolean(cursor || nextCursor)}
        canHandle={can(session, "bookings.update")}
        canCancel={can(session, "bookings.cancel")}
      />
      <Pager path={PATH} params={{ status }} cursor={cursor} nextCursor={nextCursor} />
    </>
  );
}
