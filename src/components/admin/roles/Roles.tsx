import { adminGet, can, getSession } from "@/lib/admin/api";
import type { AdminUser, Role } from "@/lib/admin/types";
import { AccessDenied } from "../ui/AccessDenied";
import { RoleCards } from "./RoleCards";

export async function Roles() {
  const session = await getSession();
  if (!can(session, "roles.read")) return <AccessDenied />;
  const [{ items }, users] = await Promise.all([
    adminGet<{ items: Role[] }>("/roles"),
    can(session, "users.read") ? adminGet<{ items: AdminUser[] }>("/users") : null,
  ]);
  return <RoleCards roles={items} users={users && users.items} canManage={can(session, "roles.manage")} />;
}
