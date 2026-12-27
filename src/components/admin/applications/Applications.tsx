import { APPLICATION_STATUSES } from "@/content/admin";
import { can, getOverview, getSession } from "@/lib/admin/api";
import { listFilters } from "@/lib/admin/listFilters";
import { readList } from "@/lib/admin/lists";
import type { Application, ListParams } from "@/lib/admin/types";
import { AccessDenied } from "../ui/AccessDenied";
import { FilterForm } from "../ui/FilterForm";
import { NoMatches } from "../ui/NoMatches";
import { Pager } from "../ui/Pager";
import { SubmissionFilter } from "../ui/SubmissionFilter";
import { ApplicationsTable } from "./ApplicationsTable";

const PATH = "/admin/applications";

export async function Applications({ searchParams }: { searchParams: Promise<ListParams> }) {
  const session = await getSession();
  if (!can(session, "applications.read")) return <AccessDenied />;
  const filters = listFilters(await searchParams, APPLICATION_STATUSES);
  const [{ items, nextCursor }, { applications: totals }] = await Promise.all([
    readList<Application>("/applications", filters, ({ id, name, email, role }) => [id, name, email, role]),
    getOverview(),
  ]);
  const searching = Boolean(filters.q || filters.from || filters.to);
  return (
    <>
      <SubmissionFilter icon="applications" totalHint="All applications" path={PATH} filters={filters} statuses={APPLICATION_STATUSES} counts={totals && { NEW: totals.new, HANDLED: totals.handled }} />
      <FilterForm path={PATH} filters={filters} searchLabel="Search reference, name, email or role" placeholder="For example, developer" />
      {searching && items.length === 0
        ? <NoMatches noun="applications" more={nextCursor !== null} />
        : <ApplicationsTable applications={items} status={filters.status} canHandle={can(session, "applications.update")} />}
      <Pager path={PATH} params={{ ...filters }} nextCursor={nextCursor} shown={items.length} />
    </>
  );
}
