import { APPLICATION_STATUSES } from "@/content/admin";
import { adminGet, can, getSession } from "@/lib/admin/api";
import { listQuery } from "@/lib/admin/listQuery";
import type { Application, CursorPage, ListParams, OverviewCounts } from "@/lib/admin/types";
import { AccessDenied } from "../ui/AccessDenied";
import { Pager } from "../ui/Pager";
import { StatusFilter } from "../ui/StatusFilter";
import { ApplicationsTable } from "./ApplicationsTable";

const PATH = "/admin/applications";

export async function Applications({ searchParams }: { searchParams: Promise<ListParams> }) {
  const session = await getSession();
  if (!can(session, "applications.read")) return <AccessDenied />;
  const { status, cursor, query } = listQuery(await searchParams, APPLICATION_STATUSES);
  const [{ items, nextCursor }, overview] = await Promise.all([
    adminGet<CursorPage<Application>>(`/applications?${query}`),
    adminGet<OverviewCounts>("/overview"),
  ]);
  const totals = overview.applications;
  return (
    <>
      <StatusFilter path={PATH} statuses={APPLICATION_STATUSES} current={status} counts={totals && { NEW: totals.new, HANDLED: totals.handled }} />
      <ApplicationsTable
        applications={items}
        status={status}
        partial={Boolean(cursor || nextCursor)}
        canHandle={can(session, "applications.update")}
      />
      <Pager path={PATH} params={{ status }} cursor={cursor} nextCursor={nextCursor} />
    </>
  );
}
