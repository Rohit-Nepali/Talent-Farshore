import { AdminIcon } from "@/components/icons/AdminIcon";
import { CUSTOM_ROLE_STYLE, ROLE_AREAS, ROLE_STYLES } from "@/content/admin";
import { count } from "@/lib/admin/format";
import type { Role } from "@/lib/admin/types";
import { Button } from "../ui/Button";
import { IconTile } from "../ui/IconTile";
import { StatusBadge } from "../ui/StatusBadge";

interface RoleCardProps {
  role: Role;
  /** How many permissions the backend has. */
  total: number;
  editable: boolean;
  onOpen: () => void;
}

export function RoleCard({ role, total, editable, onOpen }: RoleCardProps) {
  const { name, description, isSystem, permissionKeys, userCount } = role;
  const areas = ROLE_AREAS.filter(({ module }) => permissionKeys.some((key) => key.startsWith(`${module}.`)));
  const action = editable ? "Edit role" : "View role";
  return (
    <li className="admin-panel">
      <div className="admin-role-head">
        <IconTile {...(ROLE_STYLES[role.key] ?? CUSTOM_ROLE_STYLE)} />
        <h2>{name}</h2>
        <StatusBadge tone={isSystem ? "system" : "done"} icon={isSystem ? "lock" : "sliders"}>{isSystem ? "Built-in" : "Custom"}</StatusBadge>
      </div>
      <p className="admin-role-text muted">{description || "No description"}</p>
      <div className="admin-role-access">
        <span className="muted">Permissions</span>
        <strong>{permissionKeys.length} of {total}</strong>
        <progress aria-label={`Permissions held by ${name}`} value={permissionKeys.length} max={total} />
      </div>
      {areas.length > 0
        ? <ul className="admin-areas" aria-label="Can access">{areas.map(({ module, label, icon }) => <li key={module}><AdminIcon name={icon} />{label}</li>)}</ul>
        : <p className="muted">No access yet</p>}
      <div className="admin-role-foot">
        <span className={userCount === 0 ? "muted" : undefined}>
          <AdminIcon name="users" />
          {userCount === 0 ? "No users" : `${count(userCount)} ${userCount === 1 ? "user" : "users"}`}
        </span>
        <Button variant="secondary" icon={editable ? "pencil" : "eye"} label={action} aria-label={`${action}: ${name}`} onClick={onOpen} />
      </div>
    </li>
  );
}
