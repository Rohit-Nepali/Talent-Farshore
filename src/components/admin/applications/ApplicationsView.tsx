"use client";

import { useCallback } from "react";
import { APPLICATION_STATUSES } from "@/content/admin";
import { useAdminData } from "@/hooks/useAdminData";
import type { ListFilters } from "@/lib/admin/listFilters";
import { readList } from "@/lib/admin/lists";
import { adminRead } from "@/lib/admin/request";
import type { Application, ApplicationStatus, OverviewCounts } from "@/lib/admin/types";
import { AdminData } from "../ui/AdminData";
import { AdminError } from "../ui/AdminError";
import { FilterForm } from "../ui/FilterForm";
import { NoMatches } from "../ui/NoMatches";
import { Pager } from "../ui/Pager";
import { SubmissionFilter } from "../ui/SubmissionFilter";
import { TableSkeleton } from "../ui/TableSkeleton";
import { ApplicationsTable } from "./ApplicationsTable";

const PATH = "/admin/applications";

interface ApplicationsViewProps { filters: ListFilters<ApplicationStatus>; canHandle: boolean }

export function ApplicationsView({ filters, canHandle }: ApplicationsViewProps) {
  const { status, q, from, to, cursor } = filters;
  const load = useCallback(
    (signal: AbortSignal) =>
      Promise.all([
        readList<Application>("/applications", { status, q, from, to, cursor }, ({ id, name, email, role }) => [id, name, email, role], signal),
        adminRead<OverviewCounts>("/overview", signal),
      ]),
    [status, q, from, to, cursor],
  );
  const state = useAdminData(load);
  const { data, last, error, reload } = state;
  if (!last) return error ? <AdminError message={error} retry={reload} /> : <TableSkeleton stats={3} tools="filters" />;

  const totals = last[1].applications;
  const searching = Boolean(q || from || to);
  return (
    <>
      <SubmissionFilter icon="applications" totalHint="All applications" path={PATH} filters={filters} statuses={APPLICATION_STATUSES} counts={totals && { NEW: totals.new, HANDLED: totals.handled }} />
      <FilterForm path={PATH} filters={filters} searchLabel="Search reference, name, email or role" placeholder="For example, developer" />
      <AdminData state={state} skeleton={<TableSkeleton />}>
        {([{ items, nextCursor }]) => searching && items.length === 0
          ? <NoMatches noun="applications" more={nextCursor !== null} />
          : <ApplicationsTable applications={items} status={status} canHandle={canHandle} reload={reload} />}
      </AdminData>
      <Pager path={PATH} params={{ ...filters }} nextCursor={data && data[0].nextCursor} shown={data && data[0].items.length} />
    </>
  );
}
