"use client";

import { useState, type FormEvent } from "react";
import { TextField } from "@/components/form/TextField";
import { PASSWORD_LENGTH } from "@/content/admin";
import { useAdminAction } from "@/hooks/useAdminAction";
import { adminRequest } from "@/lib/admin/request";
import type { Role } from "@/lib/admin/types";
import { AdminDialog } from "../ui/AdminDialog";
import { Button } from "../ui/Button";
import { PasswordField } from "./PasswordField";
import { RolePicker } from "./RolePicker";

interface CreateUserDialogProps { roles: Role[]; reload: () => Promise<void>; onDone: (message: string) => void; onClose: () => void }

export function CreateUserDialog({ roles, reload, onDone, onClose }: CreateUserDialogProps) {
  const { pending, error, run } = useAdminAction(reload);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [roleKeys, setRoleKeys] = useState<string[]>([]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    run(() => adminRequest("POST", "/users", { email, password, roleKeys }), () => onDone(`${email} can now sign in.`));
  };
  return (
    <AdminDialog title="Add user" onClose={onClose}>
      <form className="admin-form" onSubmit={submit}>
        <TextField label="Email" type="email" autoComplete="off" required maxLength={320} value={email} onChange={(event) => setEmail(event.target.value)} />
        <PasswordField label="Password" required value={password} onChange={setPassword} />
        <p className="muted">At least {PASSWORD_LENGTH.min} characters. No email is sent, so pass it on securely.</p>
        <RolePicker roles={roles} selected={roleKeys} onChange={setRoleKeys} />
        {error && <p className="admin-error" role="alert">{error}</p>}
        <div className="admin-actions">
          <Button type="submit" icon="plus" label="Add user" loading={pending} disabled={roleKeys.length === 0} />
        </div>
      </form>
    </AdminDialog>
  );
}
