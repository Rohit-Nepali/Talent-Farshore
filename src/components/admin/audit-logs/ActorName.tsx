import type { AuditLog } from "@/lib/admin/types";

export function ActorName({ log }: { log: AuditLog }) {
  // Always with the email: admins choose their own names, so a name alone proves nothing.
  if (log.actorName) return <span>{log.actorName} <span className="muted">({log.actorEmail})</span></span>;
  if (log.actorEmail) return log.actorEmail;
  return <span className="muted">{log.actorId ? "Deleted user" : "Not signed in"}</span>;
}
