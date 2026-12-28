"use client";

import { useState } from "react";
import { auditResult, auditStyle } from "@/lib/admin/audit";
import { avatarUrl, humanize } from "@/lib/admin/format";
import type { AuditLog } from "@/lib/admin/types";
import { Avatar } from "../ui/Avatar";
import { DataRow } from "../ui/DataRow";
import { DataTable } from "../ui/DataTable";
import { DateCell } from "../ui/DateCell";
import { EmptyState } from "../ui/EmptyState";
import { IconTile } from "../ui/IconTile";
import { ResultBadge } from "../ui/ResultBadge";
import { ActorName } from "./ActorName";
import { AuditDialog } from "./AuditDialog";

export function AuditTable({ logs }: { logs: AuditLog[] }) {
  const [openLog, setOpenLog] = useState<AuditLog | null>(null);
  if (logs.length === 0) {
    return <EmptyState icon="audit" title="No activity yet" text="Sign-ins and changes will show here." />;
  }
  return (
    <>
      <DataTable label="Audit logs" columns={["Action", "Actor", "Resource", "Result", "Time (Sydney)"]}>
        {logs.map((log) => (
          <DataRow key={log.id}>
            <td>
              <div className="admin-person">
                <IconTile {...auditStyle(log)} />
                <button type="button" className="admin-link" onClick={() => setOpenLog(log)}>{humanize(log.action)}</button>
              </div>
            </td>
            <td>
              <div className="admin-person">
                <Avatar name={log.actorName ?? log.actorEmail} src={log.actorId && avatarUrl(log.actorId, log.actorAvatarVersion)} />
                <ActorName log={log} />
              </div>
            </td>
            <td className="muted">{humanize(log.targetType)}</td>
            <td><ResultBadge result={auditResult(log)} /></td>
            <DateCell iso={log.createdAt} />
          </DataRow>
        ))}
      </DataTable>
      {openLog && <AuditDialog log={openLog} onClose={() => setOpenLog(null)} />}
    </>
  );
}
