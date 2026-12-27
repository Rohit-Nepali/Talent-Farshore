"use client";

import { useState } from "react";
import { count, humanize } from "@/lib/admin/format";
import type { AdminUser, Role } from "@/lib/admin/types";
import { Button } from "../ui/Button";
import { StatusBadge } from "../ui/StatusBadge";
import { RoleDialog } from "./RoleDialog";

interface RoleCardsProps {
  roles: Role[];
  /** Null when this admin may not read users. */
  users: AdminUser[] | null;
  canManage: boolean;
}

/** "Bookings (3), Users (1)" */
const summary = (keys: string[]) => {
  const modules = keys.map((key) => key.split(".")[0]);
  return [...new Set(modules)].map((module) => `${humanize(module)} (${modules.filter((item) => item === module).length})`).join(", ") || "None";
};

export function RoleCards({ roles, users, canManage }: RoleCardsProps) {
  const [open, setOpen] = useState<Role | "new" | null>(null);
  const [notice, setNotice] = useState("");
  // The built-in super admin role always holds every permission the backend has.
  const catalog = [...new Set(roles.flatMap((role) => role.permissionKeys))].sort();
  const canEdit = (role: Role) => canManage && !role.isSystem;
  const show = (target: Role | "new") => {
    setNotice("");
    setOpen(target);
  };
  const finish = (message: string) => {
    setNotice(message);
    setOpen(null);
  };
  return (
    <>
      <div className="admin-toolbar">
        <p className="muted">Built-in roles can be assigned but not changed.</p>
        {canManage && <Button icon="plus" label="Create role" onClick={() => show("new")} />}
      </div>
      <p className="admin-notice" role="status">{notice}</p>
      <ul className="admin-roles">
        {roles.map((role) => (
          <li key={role.id} className="admin-panel">
            <div className="admin-panel-head">
              <h2>{role.name}</h2>
              <StatusBadge tone={role.isSystem ? "system" : "done"}>{role.isSystem ? "Built-in" : "Custom"}</StatusBadge>
            </div>
            <p className="muted">{role.description || "No description"}</p>
            <dl>
              <div><dt>Assigned users</dt><dd>{count(role.userCount)}</dd></div>
              <div><dt>Permissions</dt><dd>{role.permissionKeys.length} of {catalog.length}</dd></div>
            </dl>
            <p className="admin-roles-summary">{summary(role.permissionKeys)}</p>
            <Button
              variant="secondary"
              icon={canEdit(role) ? "pencil" : "eye"}
              label={canEdit(role) ? "Edit role" : "View role"}
              aria-label={`${canEdit(role) ? "Edit role" : "View role"}: ${role.name}`}
              onClick={() => show(role)}
            />
          </li>
        ))}
      </ul>
      {open && (
        <RoleDialog
          role={open === "new" ? null : open}
          catalog={catalog}
          assigned={open === "new" || !users ? null : users.filter((user) => user.roles.some(({ key }) => key === open.key)).map(({ email }) => email)}
          editable={open === "new" ? canManage : canEdit(open)}
          onDone={finish}
          onClose={() => setOpen(null)}
        />
      )}
    </>
  );
}
