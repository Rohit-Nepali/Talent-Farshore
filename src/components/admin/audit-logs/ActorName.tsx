import type { AuditLog } from "@/lib/admin/types";

export function ActorName({ log }: { log: AuditLog }) {
  if (log.actorEmail) return log.actorEmail;
  return <span className="muted">{log.actorId ? "Deleted user" : "Not signed in"}</span>;
}
