import { AUDIT_RESULTS } from "@/content/admin";
import { auditResult } from "@/lib/admin/audit";
import { dateTime, humanize } from "@/lib/admin/format";
import type { AuditLog } from "@/lib/admin/types";
import { AdminDialog } from "../ui/AdminDialog";
import { ActorName } from "./ActorName";

const asText = (value: unknown) => {
  if (Array.isArray(value)) return value.join(", ") || "None";
  return typeof value === "object" ? JSON.stringify(value) : String(value);
};

export function AuditDialog({ log, onClose }: { log: AuditLog; onClose: () => void }) {
  return (
    <AdminDialog title={humanize(log.action)} onClose={onClose}>
      <dl className="admin-details">
        <div><dt>Result</dt><dd>{AUDIT_RESULTS[auditResult(log)]}</dd></div>
        <div><dt>Time (Sydney)</dt><dd>{dateTime(log.createdAt)}</dd></div>
        <div><dt>Actor</dt><dd><ActorName log={log} /></dd></div>
        <div><dt>Resource</dt><dd>{humanize(log.targetType)}</dd></div>
        {log.targetId && <div><dt>Resource ID</dt><dd><code>{log.targetId}</code></dd></div>}
        {Object.entries(log.meta ?? {}).map(([key, value]) => <div key={key}><dt>{humanize(key)}</dt><dd>{asText(value)}</dd></div>)}
        <div><dt>Event ID</dt><dd><code>{log.id}</code></dd></div>
      </dl>
    </AdminDialog>
  );
}
