import { adminGet, can, getSession } from "@/lib/admin/api";
import { listQuery } from "@/lib/admin/listQuery";
import type { AuditLog, CursorPage, ListParams } from "@/lib/admin/types";
import { AccessDenied } from "../ui/AccessDenied";
import { Pager } from "../ui/Pager";
import { AuditTable } from "./AuditTable";

export async function AuditLogs({ searchParams }: { searchParams: Promise<ListParams> }) {
  if (!can(await getSession(), "audit.read")) return <AccessDenied />;
  const { cursor, query } = listQuery(await searchParams, []);
  const { items, nextCursor } = await adminGet<CursorPage<AuditLog>>(`/audit-logs?${query}`);
  return (
    <>
      <AuditTable logs={items} partial={Boolean(cursor || nextCursor)} />
      <Pager path="/admin/audit-logs" cursor={cursor} nextCursor={nextCursor} />
    </>
  );
}
