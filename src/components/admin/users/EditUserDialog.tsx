"use client";

import { useState, type FormEvent } from "react";
import { PASSWORD_LENGTH } from "@/content/admin";
import { useAdminAction } from "@/hooks/useAdminAction";
import { adminRequest } from "@/lib/admin/request";
import type { AdminUser, Role } from "@/lib/admin/types";
import { AdminDialog } from "../ui/AdminDialog";
import { ConfirmAction } from "../ui/ConfirmAction";
import { PasswordField } from "./PasswordField";
import { RolePicker } from "./RolePicker";

interface EditUserDialogProps {
  user: AdminUser;
  roles: Role[] | null;
  isSelf: boolean;
  onDone: (message: string) => void;
  onClose: () => void;
}

export function EditUserDialog({ user, roles, isSelf, onDone, onClose }: EditUserDialogProps) {
  const { pending, error, run } = useAdminAction();
  const currentKeys = user.roles.map((role) => role.key);
  const [roleKeys, setRoleKeys] = useState(currentKeys);
  const [password, setPassword] = useState("");
  const rolesChanged = [...roleKeys].sort().join() !== [...currentKeys].sort().join();

  const update = (body: object, message: string) =>
    run(() => adminRequest("PATCH", `/users/${user.id}`, body), () => onDone(message));
  const submit = (event: FormEvent) => {
    event.preventDefault();
    update({ ...(rolesChanged && { roleKeys }), ...(password && { password }) }, `${user.email} is updated.`);
  };
  return (
    <AdminDialog title={user.email} onClose={onClose}>
      <form className="admin-form" onSubmit={submit}>
        {roles
          ? <RolePicker roles={roles} selected={roleKeys} onChange={setRoleKeys} />
          : <p className="muted">You need access to roles to change this user’s roles.</p>}
        <PasswordField label="New password" value={password} onChange={setPassword} />
        <p className="muted">
          Leave empty to keep the current one. A new one needs at least {PASSWORD_LENGTH.min} characters and signs them out
          {isSelf && " on other devices"}.
        </p>
        {error && <p className="admin-error" role="alert">{error}</p>}
        <div className="admin-actions">
          <button type="submit" className="btn" disabled={pending || roleKeys.length === 0 || (!rolesChanged && !password)}>
            {pending ? "Saving…" : "Save changes"}
          </button>
        </div>
      </form>
      {!isSelf && (
        <div className="admin-dialog-foot">
          {user.disabledAt ? (
            <button type="button" className="btn btn-outline" disabled={pending} onClick={() => update({ disabled: false }, `${user.email} can sign in again.`)}>
              Enable account
            </button>
          ) : (
            <ConfirmAction label="Disable account" confirmLabel="Yes, disable account" keepLabel="Keep account" pending={pending} onConfirm={() => update({ disabled: true }, `${user.email} is disabled.`)}>
              {user.email} is signed out everywhere and can’t sign in until you enable the account again.
            </ConfirmAction>
          )}
        </div>
      )}
    </AdminDialog>
  );
}
