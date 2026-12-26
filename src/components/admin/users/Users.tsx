import { adminGet, can, getSession } from "@/lib/admin/api";
import type { AdminUser, Role } from "@/lib/admin/types";
import { AccessDenied } from "../ui/AccessDenied";
import { UsersTable } from "./UsersTable";

export async function Users() {
  const session = await getSession();
  if (!can(session, "users.read")) return <AccessDenied />;
  const [users, roles] = await Promise.all([
    adminGet<{ items: AdminUser[] }>("/users"),
    can(session, "roles.read") ? adminGet<{ items: Role[] }>("/roles") : null,
  ]);
  return (
    <UsersTable
      users={users.items}
      roles={roles && roles.items}
      currentUserId={session.user.id}
      canCreate={can(session, "users.create")}
      canUpdate={can(session, "users.update")}
    />
  );
}
