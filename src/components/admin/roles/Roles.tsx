import { adminGet, can, getSession } from "@/lib/admin/api";
import type { Role } from "@/lib/admin/types";
import { AccessDenied } from "../ui/AccessDenied";
import { RolesTable } from "./RolesTable";

export async function Roles() {
  const session = await getSession();
  if (!can(session, "roles.read")) return <AccessDenied />;
  const { items } = await adminGet<{ items: Role[] }>("/roles");
  return <RolesTable roles={items} canManage={can(session, "roles.manage")} />;
}
