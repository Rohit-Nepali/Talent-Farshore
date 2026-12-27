import { ROLE_STYLES } from "@/content/admin";
import { adminGet, can, getSession } from "@/lib/admin/api";
import type { AdminUser, Role } from "@/lib/admin/types";
import { AccessDenied } from "../ui/AccessDenied";
import { RoleCards } from "./RoleCards";

const BUILT_IN = Object.keys(ROLE_STYLES);
const rank = ({ key }: Role) => (BUILT_IN.includes(key) ? BUILT_IN.indexOf(key) : BUILT_IN.length);

export async function Roles() {
  const session = await getSession();
  if (!can(session, "roles.read")) return <AccessDenied />;
  const [{ items }, users] = await Promise.all([
    adminGet<{ items: Role[] }>("/roles"),
    can(session, "users.read") ? adminGet<{ items: AdminUser[] }>("/users") : null,
  ]);
  const sorted = [...items].sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
  return <RoleCards roles={sorted} users={users && users.items} canManage={can(session, "roles.manage")} />;
}
