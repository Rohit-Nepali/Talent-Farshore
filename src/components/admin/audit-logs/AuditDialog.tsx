import { AUDIT_META_ICONS } from "@/content/admin";
import { auditResult } from "@/lib/admin/audit";
import { dateTime, humanize } from "@/lib/admin/format";
import type { AuditLog } from "@/lib/admin/types";
import { AdminDialog } from "../ui/AdminDialog";
import { DetailRow } from "../ui/DetailRow";
import { ResultBadge } from "../ui/ResultBadge";
import { ActorName } from "./ActorName";

const asText = (value: unknown) => {
  if (Array.isArray(value)) return value.join(", ") || "None";
  return typeof value === "object" ? JSON.stringify(value) : String(value);
};

export function AuditDialog({ log, onClose }: { log: AuditLog; onClose: () => void }) {
  const result = auditResult(log);
  return (
    <AdminDialog title={humanize(log.action)} onClose={onClose}>
      <dl className="admin-details">
        <DetailRow icon={result === "failed" ? "circleAlert" : "circleCheck"} label="Result"><ResultBadge result={result} /></DetailRow>
        <DetailRow icon="clock" label="Time (Sydney)">{dateTime(log.createdAt)}</DetailRow>
        <DetailRow icon="user" label="Actor"><ActorName log={log} /></DetailRow>
        <DetailRow icon="database" label="Resource">{humanize(log.targetType)}</DetailRow>
        {log.targetId && <DetailRow icon="hash" label="Resource ID"><code>{log.targetId}</code></DetailRow>}
        {Object.entries(log.meta ?? {}).map(([key, value]) => <DetailRow key={key} icon={AUDIT_META_ICONS[key] ?? "info"} label={humanize(key)}>{asText(value)}</DetailRow>)}
        <DetailRow icon="activity" label="Event ID"><code>{log.id}</code></DetailRow>
      </dl>
    </AdminDialog>
  );
}
