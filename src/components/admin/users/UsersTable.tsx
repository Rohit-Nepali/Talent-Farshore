"use client";

import { useState } from "react";
import { AdminIcon } from "@/components/icons/AdminIcon";
import { useTableSearch } from "@/hooks/useTableSearch";
import { dateTime, matches } from "@/lib/admin/format";
import type { AdminUser, AuditLog, Role } from "@/lib/admin/types";
import { EmptyState } from "../ui/EmptyState";
import { NoResults } from "../ui/NoResults";
import { openRow } from "../ui/openRow";
import { StatusBadge } from "../ui/StatusBadge";
import { TableSearch } from "../ui/TableSearch";
import { CreateUserDialog } from "./CreateUserDialog";
import { UserDialog } from "./UserDialog";

interface UsersTableProps {
  users: AdminUser[];
  /** Null when this admin may not read roles, so cannot assign them. */
  roles: Role[] | null;
  /** The newest audit records, or null when this admin may not read them. */
  logs: AuditLog[] | null;
  currentUserId: string;
  canCreate: boolean;
  canUpdate: boolean;
}

export function UsersTable({ users, roles, logs, currentUserId, canCreate, canUpdate }: UsersTableProps) {
  const { query, setQuery, inputRef, clear } = useTableSearch();
  const [opened, setOpened] = useState<AdminUser | "new" | null>(null);
  const [notice, setNotice] = useState("");
  const shown = users.filter((user) => matches(query, user.email, ...user.roles.map((role) => role.name)));
  const open = (target: AdminUser | "new") => {
    setNotice("");
    setOpened(target);
  };
  const finish = (message: string) => {
    setNotice(message);
    setOpened(null);
  };
  const close = () => setOpened(null);
  return (
    <>
      <div className="admin-toolbar">
        <TableSearch
          label="Search email or role"
          placeholder="For example, Super admin"
          value={query}
          inputRef={inputRef}
          onChange={setQuery}
          onClear={clear}
          shown={shown.length}
          total={users.length}
        />
        {canCreate && roles && <button type="button" className="btn" onClick={() => open("new")}><AdminIcon name="plus" />Add user</button>}
      </div>
      <p className="admin-notice" role="status">{notice}</p>
      {users.length === 0 ? (
        <EmptyState icon="users" title="No users in this group" text="Choose another group to see the rest." />
      ) : shown.length === 0 ? (
        <NoResults noun="users" query={query} onClear={clear} />
      ) : (
        <table className="admin-table">
          <thead>
            <tr><th>User</th><th>Roles</th><th>Added</th><th>Status</th></tr>
          </thead>
          <tbody>
            {shown.map((user) => (
              <tr key={user.id} className="is-clickable" onClick={openRow}>
                <td>
                  <div className="admin-person">
                    <span className="admin-avatar" aria-hidden="true">{user.email.charAt(0).toUpperCase()}</span>
                    <span>
                      <button type="button" className="admin-link" onClick={() => open(user)}>{user.email}</button>
                      {user.id === currentUserId && <span className="muted"> (you)</span>}
                    </span>
                  </div>
                </td>
                <td data-label="Roles">
                  <div className="admin-tags">
                    {user.roles.map((role) => <StatusBadge key={role.key} tone="system">{role.name}</StatusBadge>)}
                    {user.roles.length === 0 && "None"}
                  </div>
                </td>
                <td data-label="Added">{dateTime(user.createdAt)}</td>
                <td data-label="Status">
                  <StatusBadge tone={user.disabledAt ? "off" : "done"}>{user.disabledAt ? "Disabled" : "Active"}</StatusBadge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {opened === "new" && roles && <CreateUserDialog roles={roles} onDone={finish} onClose={close} />}
      {opened && opened !== "new" && (
        <UserDialog user={opened} roles={roles} logs={logs} isSelf={opened.id === currentUserId} canUpdate={canUpdate} onDone={finish} onClose={close} />
      )}
    </>
  );
}
