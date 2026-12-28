"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { AdminIcon } from "@/components/icons/AdminIcon";
import { PASSWORD_LENGTH, PROFILE_PAGE } from "@/content/admin";
import { useAdminAction } from "@/hooks/useAdminAction";
import { dateTime, roleList } from "@/lib/admin/format";
import { adminRequest } from "@/lib/admin/request";
import type { AdminUser, AuditLog, Role } from "@/lib/admin/types";
import { ActivityList } from "../ui/ActivityList";
import { AdminDialog } from "../ui/AdminDialog";
import { Button } from "../ui/Button";
import { ConfirmAction } from "../ui/ConfirmAction";
import { DetailRow } from "../ui/DetailRow";
import { AccountBadge } from "./AccountBadge";
import { PasswordField } from "./PasswordField";
import { RolePicker } from "./RolePicker";

/** How many of the user's own audit records to list. */
const ACTIVITY_LIMIT = 5;

interface UserDialogProps {
  user: AdminUser;
  roles: Role[] | null;
  /** The newest audit records, or null when this admin may not read them. */
  logs: AuditLog[] | null;
  isSelf: boolean;
  canUpdate: boolean;
  reload: () => Promise<void>;
  onDone: (message: string) => void;
  onClose: () => void;
}

export function UserDialog({ user, roles, logs, isSelf, canUpdate, reload, onDone, onClose }: UserDialogProps) {
  const { pending, error, run } = useAdminAction(reload);
  const currentKeys = user.roles.map((role) => role.key);
  const [roleKeys, setRoleKeys] = useState(currentKeys);
  const [password, setPassword] = useState("");
  const activity = (logs ?? []).filter((log) => log.actorId === user.id || log.targetId === user.id).slice(0, ACTIVITY_LIMIT);
  const rolesChanged = [...roleKeys].sort().join() !== [...currentKeys].sort().join();

  const update = (body: object, message: string) =>
    run(() => adminRequest("PATCH", `/users/${user.id}`, body), () => onDone(message));
  const submit = (event: FormEvent) => {
    event.preventDefault();
    update({ ...(rolesChanged && { roleKeys }), ...(password && { password }) }, `${user.email} is updated.`);
  };
  return (
    <AdminDialog title={user.email} onClose={onClose}>
      <dl className="admin-details">
        {user.name && <DetailRow icon="user" label="Name">{user.name}</DetailRow>}
        <DetailRow icon={user.disabledAt ? "userX" : "userCheck"} label="Status"><AccountBadge disabled={user.disabledAt !== null} /></DetailRow>
        <DetailRow icon="roles" label="Roles">{roleList(user.roles)}</DetailRow>
        <DetailRow icon="calendarPlus" label="Added">{dateTime(user.createdAt)}</DetailRow>
        {user.disabledAt && <DetailRow icon="ban" label="Disabled">{dateTime(user.disabledAt)}</DetailRow>}
      </dl>
      {logs && (
        <section className="admin-dialog-section">
          <h3><AdminIcon name="activity" />Recent activity</h3>
          {activity.length > 0 ? <ActivityList logs={activity} /> : <p className="muted">None in the newest {logs.length} audit records.</p>}
        </section>
      )}
      {canUpdate && (
        <section className="admin-dialog-section">
          <h3><AdminIcon name="sliders" />Manage access</h3>
          <form className="admin-form" onSubmit={submit}>
            {roles
              ? <RolePicker roles={roles} selected={roleKeys} onChange={setRoleKeys} />
              : <p className="muted">You need access to roles to change this user’s roles.</p>}
            {isSelf ? (
              <p className="muted">Change your own password on <Link className="admin-link" href={PROFILE_PAGE.href}>your profile</Link>.</p>
            ) : (
              <>
                <PasswordField label="New password" value={password} onChange={setPassword} />
                <p className="muted">Leave empty to keep the current one. A new one needs at least {PASSWORD_LENGTH.min} characters and signs them out.</p>
              </>
            )}
            {error && <p className="admin-error" role="alert">{error}</p>}
            <div className="admin-actions">
              <Button type="submit" icon="check" label="Save changes" loading={pending} disabled={roleKeys.length === 0 || (!rolesChanged && !password)} />
            </div>
          </form>
        </section>
      )}
      {canUpdate && !isSelf && (
        <div className="admin-dialog-foot">
          {user.disabledAt ? (
            <Button variant="secondary" icon="unlock" label="Enable account" loading={pending} onClick={() => update({ disabled: false }, `${user.email} can sign in again.`)} />
          ) : (
            <ConfirmAction
              label="Disable account"
              labelIcon="lock"
              confirmLabel="Yes, disable account"
              confirmIcon="lock"
              keepLabel="Keep account"
              keepIcon="arrowLeft"
              pending={pending}
              onConfirm={() => update({ disabled: true }, `${user.email} is disabled.`)}
            >
              {user.email} is signed out everywhere and can’t sign in until you enable the account again.
            </ConfirmAction>
          )}
        </div>
      )}
    </AdminDialog>
  );
}
