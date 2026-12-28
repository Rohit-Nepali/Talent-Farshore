import { BOOKING_STATUSES } from "@/content/admin";
import { can, getSession } from "@/lib/admin/api";
import { listFilters } from "@/lib/admin/listFilters";
import type { ListParams } from "@/lib/admin/types";
import { AccessDenied } from "../ui/AccessDenied";
import { BookingsView } from "./BookingsView";

/** Checks access here; the browser reads the bookings. */
export async function Bookings({ searchParams }: { searchParams: Promise<ListParams> }) {
  const session = await getSession();
  if (!can(session, "bookings.read")) return <AccessDenied />;
  return <BookingsView filters={listFilters(await searchParams, BOOKING_STATUSES)} canHandle={can(session, "bookings.update")} canCancel={can(session, "bookings.cancel")} />;
}
