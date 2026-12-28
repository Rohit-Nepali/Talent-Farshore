import { AdminIcon } from "@/components/icons/AdminIcon";

export function AssignedUsers({ emails }: { emails: string[] }) {
  return (
    <section className="admin-dialog-section">
      <h3><AdminIcon name="users" />Assigned users</h3>
      {emails.length === 0
        ? <p className="muted">Nobody has this role.</p>
        : <ul className="admin-plain-list">{emails.map((email) => <li key={email}>{email}</li>)}</ul>}
    </section>
  );
}
