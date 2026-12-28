import { AdminIcon } from "@/components/icons/AdminIcon";
import { auditResult, auditStyle } from "@/lib/admin/audit";
import { dateTime, humanize } from "@/lib/admin/format";
import type { AuditLog } from "@/lib/admin/types";
import { ActorName } from "../audit-logs/ActorName";
import { IconTile } from "./IconTile";
import { ResultBadge } from "./ResultBadge";

export function ActivityList({ logs }: { logs: AuditLog[] }) {
  return (
    <ul className="admin-activity">
      {logs.map((log) => (
        <li key={log.id}>
          <IconTile {...auditStyle(log)} />
          <div>
            <strong>{humanize(log.action)}</strong>
            <p className="muted"><ActorName log={log} /></p>
          </div>
          <ResultBadge result={auditResult(log)} />
          <time dateTime={log.createdAt}><AdminIcon name="clock" />{dateTime(log.createdAt)}</time>
        </li>
      ))}
    </ul>
  );
}
