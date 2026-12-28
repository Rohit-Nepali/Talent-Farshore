import { AUDIT_RESULTS, type AuditResult } from "@/content/admin";
import { can, getSession } from "@/lib/admin/api";
import { listFilters, oneOf, param } from "@/lib/admin/listFilters";
import type { ListParams } from "@/lib/admin/types";
import { AccessDenied } from "../ui/AccessDenied";
import { AuditLogsView } from "./AuditLogsView";

const RESULTS = Object.keys(AUDIT_RESULTS) as AuditResult[];

/** Checks access here; the browser reads the records. */
export async function AuditLogs({ searchParams }: { searchParams: Promise<ListParams> }) {
  if (!can(await getSession(), "audit.read")) return <AccessDenied />;
  const params = await searchParams;
  return (
    <AuditLogsView
      filters={{ ...listFilters(params, []), actor: param(params, "actor"), action: param(params, "action"), result: oneOf(RESULTS, param(params, "result")) }}
    />
  );
}
