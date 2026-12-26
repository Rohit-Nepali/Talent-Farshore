"use client";

import { useState } from "react";
import { AdminIcon } from "@/components/icons/AdminIcon";
import { useTableSearch } from "@/hooks/useTableSearch";
import { dateTime, matches } from "@/lib/admin/format";
import type { AdminUser, Role } from "@/lib/admin/types";
import { NoResults } from "../ui/NoResults";
import { openRow } from "../ui/openRow";
import { StatusBadge } from "../ui/StatusBadge";
import { TableSearch } from "../ui/TableSearch";
import { CreateUserDialog } from "./CreateUserDialog";
import { EditUserDialog } from "./EditUserDialog";

interface UsersTableProps {
  users: AdminUser[];
  /** Null when this admin may not read roles, so cannot assign them. */
  roles: Role[] | null;
  currentUserId: string;
  canCreate: boolean;
  canUpdate: boolean;
}

export function UsersTable({ users, roles, currentUserId, canCreate, canUpdate }: UsersTableProps) {
  const { query, setQuery, inputRef, clear } = useTableSearch();
  const [editing, setEditing] = useState<AdminUser | "new" | null>(null);
  const [notice, setNotice] = useState("");
  const shown = users.filter((user) => matches(query, user.email, ...user.roles.map((role) => role.name)));
  const open = (target: AdminUser | "new") => {
    setNotice("");
    setEditing(target);
  };
  const finish = (message: string) => {
    setNotice(message);
    setEditing(null);
  };
  const close = () => setEditing(null);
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
      {shown.length === 0 ? (
        <NoResults noun="users" query={query} onClear={clear} />
      ) : (
        <table className="admin-table">
          <thead>
            <tr><th>Email</th><th>Roles</th><th>Added</th><th>Status</th></tr>
          </thead>
          <tbody>
            {shown.map((user) => (
              <tr key={user.id} className={canUpdate ? "is-clickable" : undefined} onClick={canUpdate ? openRow : undefined}>
                <td>
                  {canUpdate
                    ? <button type="button" className="admin-link" onClick={() => open(user)}>{user.email}</button>
                    : user.email}
                  {user.id === currentUserId && <span className="muted"> (you)</span>}
                </td>
                <td data-label="Roles">{user.roles.map((role) => role.name).join(", ") || "None"}</td>
                <td data-label="Added">{dateTime(user.createdAt)}</td>
                <td data-label="Status">
                  <StatusBadge tone={user.disabledAt ? "off" : "done"}>{user.disabledAt ? "Disabled" : "Active"}</StatusBadge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {editing === "new" && roles && <CreateUserDialog roles={roles} onDone={finish} onClose={close} />}
      {editing && editing !== "new" && (
        <EditUserDialog user={editing} roles={roles} isSelf={editing.id === currentUserId} onDone={finish} onClose={close} />
      )}
    </>
  );
}
