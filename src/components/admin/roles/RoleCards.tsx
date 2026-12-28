"use client";

import { useState } from "react";
import { AdminIcon } from "@/components/icons/AdminIcon";
import type { AdminUser, Role } from "@/lib/admin/types";
import { Button } from "../ui/Button";
import { RoleCard } from "./RoleCard";
import { RoleDialog } from "./RoleDialog";

interface RoleCardsProps {
  roles: Role[];
  /** Null when this admin may not read users. */
  users: AdminUser[] | null;
  canManage: boolean;
  reload: () => Promise<void>;
}

export function RoleCards({ roles, users, canManage, reload }: RoleCardsProps) {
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
        <p className="admin-hint muted"><AdminIcon name="info" />Built-in roles can be assigned but not changed.</p>
        {canManage && <Button icon="plus" label="Create role" onClick={() => show("new")} />}
      </div>
      <p className="admin-notice" role="status">{notice}</p>
      <ul className="admin-roles">
        {roles.map((role) => (
          <RoleCard key={role.id} role={role} total={catalog.length} editable={canEdit(role)} onOpen={() => show(role)} />
        ))}
      </ul>
      {open && (
        <RoleDialog
          role={open === "new" ? null : open}
          catalog={catalog}
          assigned={open === "new" || !users ? null : users.filter((user) => user.roles.some(({ key }) => key === open.key)).map(({ email }) => email)}
          editable={open === "new" ? canManage : canEdit(open)}
          reload={reload}
          onDone={finish}
          onClose={() => setOpen(null)}
        />
      )}
    </>
  );
}
