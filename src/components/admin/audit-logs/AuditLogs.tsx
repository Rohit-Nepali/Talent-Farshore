import { AUDIT_RESULTS, type AuditResult } from "@/content/admin";
import { adminGet, can, getSession } from "@/lib/admin/api";
import { auditResult } from "@/lib/admin/audit";
import { humanize } from "@/lib/admin/format";
import { listFilters, oneOf, param } from "@/lib/admin/listFilters";
import { readList } from "@/lib/admin/lists";
import type { AuditLog, CursorPage, ListParams } from "@/lib/admin/types";
import { AccessDenied } from "../ui/AccessDenied";
import { FilterForm } from "../ui/FilterForm";
import { FilterSelect } from "../ui/FilterSelect";
import { NoMatches } from "../ui/NoMatches";
import { Pager } from "../ui/Pager";
import { AuditTable } from "./AuditTable";

const PATH = "/admin/audit-logs";
const PAGE_SIZE = 15;
const RESULTS = Object.keys(AUDIT_RESULTS) as AuditResult[];

/** The choices for a filter, always including the one in use. */
const choices = (values: (string | null)[], current: string | undefined) =>
  [...new Set([...values, current ?? null])].filter((value) => value !== null).sort();

export async function AuditLogs({ searchParams }: { searchParams: Promise<ListParams> }) {
  if (!can(await getSession(), "audit.read")) return <AccessDenied />;
  const params = await searchParams;
  const extra = { actor: param(params, "actor"), action: param(params, "action"), result: oneOf(RESULTS, param(params, "result")) };
  const { actor, action, result } = extra;
  const filters = { ...listFilters(params, []), ...extra };
  const extraActive = Boolean(actor || action || result);

  const [{ items, nextCursor }, recent] = await Promise.all([
    readList<AuditLog>(
      "/audit-logs",
      filters,
      (log) => [log.actorEmail, humanize(log.action), humanize(log.targetType), log.targetId, JSON.stringify(log.meta)],
      extraActive
        ? (log) => (!actor || log.actorEmail === actor) && (!action || log.action === action) && (!result || auditResult(log) === result)
        : undefined,
      PAGE_SIZE,
    ),
    // The filters offer the actors and actions found in the newest records.
    adminGet<CursorPage<AuditLog>>("/audit-logs?limit=100"),
  ]);
  const searching = Boolean(filters.q || filters.from || filters.to) || extraActive;
  return (
    <>
      <FilterForm path={PATH} filters={filters} searchLabel="Search actor, resource or details" placeholder="For example, booking" extraActive={extraActive}>
        <FilterSelect label="Actor" name="actor" all="All actors" value={actor} options={choices(recent.items.map((log) => log.actorEmail), actor).map((email) => [email, email])} />
        <FilterSelect label="Action" name="action" all="All actions" value={action} options={choices(recent.items.map((log) => log.action), action).map((key) => [key, humanize(key)])} />
        <FilterSelect label="Result" name="result" all="All results" value={result} options={Object.entries(AUDIT_RESULTS)} />
      </FilterForm>
      {searching && items.length === 0 ? <NoMatches noun="activity" more={nextCursor !== null} /> : <AuditTable logs={items} />}
      <Pager path={PATH} params={{ ...filters }} nextCursor={nextCursor} shown={items.length} />
    </>
  );
}
