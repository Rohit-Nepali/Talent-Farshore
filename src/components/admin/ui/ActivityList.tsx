import { AdminIcon } from "@/components/icons/AdminIcon";
import { AUDIT_RESULTS } from "@/content/admin";
import { auditIcon, auditResult } from "@/lib/admin/audit";
import { dateTime, humanize } from "@/lib/admin/format";
import type { AuditLog } from "@/lib/admin/types";
import { ActorName } from "../audit-logs/ActorName";
import { StatusBadge } from "./StatusBadge";

export function ActivityList({ logs }: { logs: AuditLog[] }) {
  return (
    <ul className="admin-activity">
      {logs.map((log) => {
        const result = auditResult(log);
        return (
          <li key={log.id}>
            <span className={`admin-chip ${result === "failed" ? "is-failed" : ""}`}><AdminIcon name={auditIcon(log)} /></span>
            <div>
              <strong>{humanize(log.action)}</strong>
              <p className="muted"><ActorName log={log} /></p>
            </div>
            <StatusBadge tone={result === "failed" ? "failed" : "done"}>{AUDIT_RESULTS[result]}</StatusBadge>
            <time dateTime={log.createdAt}>{dateTime(log.createdAt)}</time>
          </li>
        );
      })}
    </ul>
  );
}
