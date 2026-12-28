"use client";

import { useState } from "react";
import { useTableSearch } from "@/hooks/useTableSearch";
import { avatarUrl, matches } from "@/lib/admin/format";
import type { AdminUser, AuditLog, Role } from "@/lib/admin/types";
import { Avatar } from "../ui/Avatar";
import { Button } from "../ui/Button";
import { DataRow } from "../ui/DataRow";
import { DataTable } from "../ui/DataTable";
import { DateCell } from "../ui/DateCell";
import { EmptyState } from "../ui/EmptyState";
import { NoResults } from "../ui/NoResults";
import { StatusBadge } from "../ui/StatusBadge";
import { TableSearch } from "../ui/TableSearch";
import { AccountBadge } from "./AccountBadge";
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
  reload: () => Promise<void>;
}

export function UsersTable({ users, roles, logs, currentUserId, canCreate, canUpdate, reload }: UsersTableProps) {
  const { query, setQuery, inputRef, clear } = useTableSearch();
  const [opened, setOpened] = useState<AdminUser | "new" | null>(null);
  const [notice, setNotice] = useState("");
  const shown = users.filter((user) => matches(query, user.name, user.email, ...user.roles.map((role) => role.name)));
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
          label="Search name, email or role"
          placeholder="For example, Super admin"
          value={query}
          inputRef={inputRef}
          onChange={setQuery}
          onClear={clear}
          shown={shown.length}
          total={users.length}
        />
        {canCreate && roles && <Button icon="plus" label="Add user" onClick={() => open("new")} />}
      </div>
      <p className="admin-notice" role="status">{notice}</p>
      {users.length === 0 ? (
        <EmptyState icon="users" title="No users in this group" text="Choose another group to see the rest." />
      ) : shown.length === 0 ? (
        <NoResults noun="users" query={query} onClear={clear} />
      ) : (
        <DataTable label="Users" columns={["User", "Roles", "Added", "Status"]}>
          {shown.map((user) => (
            <DataRow key={user.id}>
              <td>
                <div className="admin-person">
                  <Avatar name={user.name ?? user.email} src={avatarUrl(user.id, user.avatarVersion)} />
                  <span>
                    <button type="button" className="admin-link" onClick={() => open(user)}>{user.name ?? user.email}</button>
                    {user.id === currentUserId && <span className="muted"> (you)</span>}
                    {user.name && <span className="admin-person-email muted">{user.email}</span>}
                  </span>
                </div>
              </td>
              <td>
                <div className="admin-tags">
                  {user.roles.map((role) => <StatusBadge key={role.key} tone="system">{role.name}</StatusBadge>)}
                  {user.roles.length === 0 && "None"}
                </div>
              </td>
              <DateCell iso={user.createdAt} />
              <td><AccountBadge disabled={user.disabledAt !== null} /></td>
            </DataRow>
          ))}
        </DataTable>
      )}
      {opened === "new" && roles && <CreateUserDialog roles={roles} reload={reload} onDone={finish} onClose={close} />}
      {opened && opened !== "new" && (
        <UserDialog user={opened} roles={roles} logs={logs} isSelf={opened.id === currentUserId} canUpdate={canUpdate} reload={reload} onDone={finish} onClose={close} />
      )}
    </>
  );
}
