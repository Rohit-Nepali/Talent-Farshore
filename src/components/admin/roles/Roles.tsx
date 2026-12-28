import { can, getSession } from "@/lib/admin/api";
import { AccessDenied } from "../ui/AccessDenied";
import { RolesView } from "./RolesView";

/** Checks access here; the browser reads the roles. */
export async function Roles() {
  const session = await getSession();
  if (!can(session, "roles.read")) return <AccessDenied />;
  return <RolesView canReadUsers={can(session, "users.read")} canManage={can(session, "roles.manage")} />;
}
