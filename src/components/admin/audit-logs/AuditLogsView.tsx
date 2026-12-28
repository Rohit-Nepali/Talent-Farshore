"use client";

import { useCallback } from "react";
import { AUDIT_RESULTS, type AuditResult } from "@/content/admin";
import { useAdminData } from "@/hooks/useAdminData";
import { auditResult } from "@/lib/admin/audit";
import { humanize } from "@/lib/admin/format";
import type { ListFilters } from "@/lib/admin/listFilters";
import { readList } from "@/lib/admin/lists";
import { adminRead } from "@/lib/admin/request";
import type { AuditLog, CursorPage } from "@/lib/admin/types";
import { AdminData } from "../ui/AdminData";
import { AdminError } from "../ui/AdminError";
import { FilterForm } from "../ui/FilterForm";
import { FilterSelect } from "../ui/FilterSelect";
import { NoMatches } from "../ui/NoMatches";
import { Pager } from "../ui/Pager";
import { TableSkeleton } from "../ui/TableSkeleton";
import { AuditTable } from "./AuditTable";

const PATH = "/admin/audit-logs";
const PAGE_SIZE = 15;

interface AuditLogsViewProps { filters: ListFilters & { actor?: string; action?: string; result?: AuditResult } }

/** The choices for a filter, always including the one in use. */
const choices = (values: (string | null)[], current: string | undefined) =>
  [...new Set([...values, current ?? null])].filter((value) => value !== null).sort();

export function AuditLogsView({ filters }: AuditLogsViewProps) {
  const { q, from, to, cursor, actor, action, result } = filters;
  const extraActive = Boolean(actor || action || result);
  const load = useCallback(
    (signal: AbortSignal) =>
      Promise.all([
        readList<AuditLog>(
          "/audit-logs",
          { q, from, to, cursor },
          (log) => [log.actorName, log.actorEmail, humanize(log.action), humanize(log.targetType), log.targetId, JSON.stringify(log.meta)],
          signal,
          extraActive
            ? (log) => (!actor || log.actorEmail === actor) && (!action || log.action === action) && (!result || auditResult(log) === result)
            : undefined,
          PAGE_SIZE,
        ),
        // The filters offer the actors and actions found in the newest records.
        adminRead<CursorPage<AuditLog>>("/audit-logs?limit=100", signal),
      ]),
    [q, from, to, cursor, actor, action, result, extraActive],
  );
  const state = useAdminData(load);
  const { data, last, error, reload } = state;
  if (!last) return error ? <AdminError message={error} retry={reload} /> : <TableSkeleton tools="audit-filters" />;

  const recent = last[1].items;
  const searching = Boolean(q || from || to) || extraActive;
  return (
    <>
      <FilterForm path={PATH} filters={filters} searchLabel="Search actor, resource or details" placeholder="For example, booking" extraActive={extraActive}>
        <FilterSelect label="Actor" name="actor" all="All actors" value={actor} options={choices(recent.map((log) => log.actorEmail), actor).map((email) => [email, email])} />
        <FilterSelect label="Action" name="action" all="All actions" value={action} options={choices(recent.map((log) => log.action), action).map((key) => [key, humanize(key)])} />
        <FilterSelect label="Result" name="result" all="All results" value={result} options={Object.entries(AUDIT_RESULTS)} />
      </FilterForm>
      <AdminData state={state} skeleton={<TableSkeleton />}>
        {([{ items, nextCursor }]) => (searching && items.length === 0 ? <NoMatches noun="activity" more={nextCursor !== null} /> : <AuditTable logs={items} />)}
      </AdminData>
      <Pager path={PATH} params={{ ...filters }} nextCursor={data && data[0].nextCursor} shown={data && data[0].items.length} />
    </>
  );
}
