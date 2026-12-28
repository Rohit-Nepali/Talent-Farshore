"use client";

import { useState, type FormEvent } from "react";
import { TextField } from "@/components/form/TextField";
import { useAdminAction } from "@/hooks/useAdminAction";
import { count } from "@/lib/admin/format";
import { adminRequest } from "@/lib/admin/request";
import type { Role } from "@/lib/admin/types";
import { AdminDialog } from "../ui/AdminDialog";
import { Button } from "../ui/Button";
import { ConfirmAction } from "../ui/ConfirmAction";
import { DetailRow } from "../ui/DetailRow";
import { AssignedUsers } from "./AssignedUsers";
import { PermissionMatrix } from "./PermissionMatrix";
import { RoleTypeBadge } from "./RoleTypeBadge";

interface RoleDialogProps {
  /** Null to create one. */
  role: Role | null;
  catalog: string[];
  /** Emails of the users who have it, or null when this admin may not read users. */
  assigned: string[] | null;
  editable: boolean;
  reload: () => Promise<void>;
  onDone: (message: string) => void;
  onClose: () => void;
}

export function RoleDialog({ role, catalog, assigned, editable, reload, onDone, onClose }: RoleDialogProps) {
  const { pending, error, run } = useAdminAction(reload);
  const [key, setKey] = useState("");
  const [name, setName] = useState(role?.name ?? "");
  const [description, setDescription] = useState(role?.description ?? "");
  const [permissionKeys, setPermissionKeys] = useState(role?.permissionKeys ?? []);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const fields = { name, description, permissionKeys };
    run(
      () => (role ? adminRequest("PATCH", `/roles/${role.id}`, fields) : adminRequest("POST", "/roles", { key, ...fields })),
      () => onDone(`${name} is saved.`),
    );
  };

  const details = role && (
    <dl className="admin-details">
      <DetailRow icon={role.isSystem ? "lock" : "sliders"} label="Type"><RoleTypeBadge isSystem={role.isSystem} /></DetailRow>
      <DetailRow icon="hash" label="Key"><code>{role.key}</code></DetailRow>
      <DetailRow icon="users" label="Users">{count(role.userCount)}</DetailRow>
      {!editable && role.description && <DetailRow icon="info" label="Description">{role.description}</DetailRow>}
    </dl>
  );

  if (!editable) {
    return (
      <AdminDialog title={role?.name ?? "Role"} onClose={onClose}>
        <p className="muted">{role?.isSystem ? "This is a built-in role, so it can’t be changed." : "You can view this role but not change it."}</p>
        {details}
        <PermissionMatrix catalog={catalog} selected={permissionKeys} />
        {assigned && <AssignedUsers emails={assigned} />}
      </AdminDialog>
    );
  }
  return (
    <AdminDialog title={role ? `Edit ${role.name}` : "Create role"} onClose={onClose}>
      {details}
      <form className="admin-form" onSubmit={submit}>
        <TextField label="Name" required maxLength={100} value={name} onChange={(event) => setName(event.target.value)} />
        {!role && (
          <>
            <TextField label="Key" required pattern="[a-z][a-z0-9_]{1,49}" placeholder="support_team" value={key} onChange={(event) => setKey(event.target.value)} />
            <p className="muted">Lowercase letters, numbers and underscores. It can’t be changed later.</p>
          </>
        )}
        <TextField label="Description" maxLength={500} value={description} onChange={(event) => setDescription(event.target.value)} />
        <PermissionMatrix catalog={catalog} selected={permissionKeys} onChange={setPermissionKeys} />
        {role && role.userCount > 0 && <p className="muted">Changes apply to {role.userCount === 1 ? "1 user" : `${role.userCount} users`} straight away.</p>}
        {error && <p className="admin-error" role="alert">{error}</p>}
        <div className="admin-actions">
          <Button type="submit" icon={role ? "check" : "plus"} label={role ? "Save changes" : "Create role"} loading={pending} />
        </div>
      </form>
      {role && assigned && <AssignedUsers emails={assigned} />}
      {role && (
        <div className="admin-dialog-foot">
          {role.userCount > 0 ? (
            <p className="muted">To delete this role, first remove it from every user who has it.</p>
          ) : (
            <ConfirmAction
              label="Delete role"
              labelIcon="trash"
              confirmLabel="Yes, delete role"
              confirmIcon="trash"
              keepLabel="Keep role"
              keepIcon="arrowLeft"
              pending={pending}
              onConfirm={() => run(() => adminRequest("DELETE", `/roles/${role.id}`), () => onDone(`${role.name} is deleted.`))}
            >
              {role.name} will be permanently deleted. No users have it.
            </ConfirmAction>
          )}
        </div>
      )}
    </AdminDialog>
  );
}
