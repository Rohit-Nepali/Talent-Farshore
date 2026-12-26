"use client";

import { useState } from "react";
import { AUDIT_RESULTS } from "@/content/admin";
import { auditResult } from "@/lib/admin/audit";
import { dateTime, humanize } from "@/lib/admin/format";
import type { AuditLog } from "@/lib/admin/types";
import { EmptyState } from "../ui/EmptyState";
import { openRow } from "../ui/openRow";
import { StatusBadge } from "../ui/StatusBadge";
import { ActorName } from "./ActorName";
import { AuditDialog } from "./AuditDialog";

export function AuditTable({ logs }: { logs: AuditLog[] }) {
  const [openLog, setOpenLog] = useState<AuditLog | null>(null);
  if (logs.length === 0) {
    return <EmptyState icon="audit" title="No activity yet" text="Sign-ins and changes will show here." />;
  }
  return (
    <>
      <table className="admin-table">
        <thead>
          <tr><th>Action</th><th>Actor</th><th>Resource</th><th>Result</th><th>Time (Sydney)</th></tr>
        </thead>
        <tbody>
          {logs.map((log) => {
            const result = auditResult(log);
            return (
              <tr key={log.id} className="is-clickable" onClick={openRow}>
                <td><button type="button" className="admin-link" onClick={() => setOpenLog(log)}>{humanize(log.action)}</button></td>
                <td data-label="Actor"><ActorName log={log} /></td>
                <td data-label="Resource">{humanize(log.targetType)}</td>
                <td data-label="Result"><StatusBadge tone={result === "failed" ? "failed" : "done"}>{AUDIT_RESULTS[result]}</StatusBadge></td>
                <td data-label="Time (Sydney)"><time dateTime={log.createdAt}>{dateTime(log.createdAt)}</time></td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {openLog && <AuditDialog log={openLog} onClose={() => setOpenLog(null)} />}
    </>
  );
}
