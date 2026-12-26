import { AdminIcon } from "@/components/icons/AdminIcon";
import { humanize } from "@/lib/admin/format";
import type { AuditLog } from "@/lib/admin/types";

const asText = (value: unknown) => {
  if (Array.isArray(value)) return value.join(", ");
  return typeof value === "object" ? JSON.stringify(value) : String(value);
};

/** Folded, so long details don't stretch the table. */
export function AuditDetails({ log }: { log: AuditLog }) {
  const entries = Object.entries(log.meta ?? {});
  if (entries.length === 0 && !log.targetId) return <span className="muted">None</span>;
  return (
    <details className="admin-audit-details">
      <summary>Show <AdminIcon name="chevronDown" /></summary>
      <dl>
        {entries.map(([key, value]) => <div key={key}><dt>{humanize(key)}</dt><dd>{asText(value)}</dd></div>)}
        {log.targetId && <div><dt>Resource ID</dt><dd>{log.targetId}</dd></div>}
      </dl>
    </details>
  );
}
