"use client";

import { useState } from "react";
import { AdminIcon } from "@/components/icons/AdminIcon";
import type { Role } from "@/lib/admin/types";
import { openRow } from "../ui/openRow";
import { StatusBadge } from "../ui/StatusBadge";
import { RoleDialog } from "./RoleDialog";

interface RolesTableProps { roles: Role[]; canManage: boolean }

export function RolesTable({ roles, canManage }: RolesTableProps) {
  const [open, setOpen] = useState<Role | "new" | null>(null);
  const [notice, setNotice] = useState("");
  // The built-in super admin role always holds every permission the backend has.
  const catalog = [...new Set(roles.flatMap((role) => role.permissionKeys))].sort();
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
        {canManage && <button type="button" className="btn" onClick={() => show("new")}><AdminIcon name="plus" />Create role</button>}
      </div>
      <p className="admin-notice" role="status">{notice}</p>
      <table className="admin-table">
        <thead>
          <tr><th>Role</th><th>Description</th><th>Permissions</th><th>Users</th><th>Type</th></tr>
        </thead>
        <tbody>
          {roles.map((role) => (
            <tr key={role.id} className="is-clickable" onClick={openRow}>
              <td><button type="button" className="admin-link" onClick={() => show(role)}>{role.name}</button></td>
              <td data-label="Description">{role.description || "None"}</td>
              <td data-label="Permissions">{role.permissionKeys.length} of {catalog.length}</td>
              <td data-label="Users">{role.userCount}</td>
              <td data-label="Type">
                <StatusBadge tone={role.isSystem ? "system" : "done"}>{role.isSystem ? "Built-in" : "Custom"}</StatusBadge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {open && (
        <RoleDialog
          role={open === "new" ? null : open}
          catalog={catalog}
          editable={canManage && (open === "new" || !open.isSystem)}
          onDone={finish}
          onClose={() => setOpen(null)}
        />
      )}
    </>
  );
}
