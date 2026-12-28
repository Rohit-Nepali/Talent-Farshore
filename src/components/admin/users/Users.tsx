import { USER_GROUPS, type UserGroup } from "@/content/admin";
import { can, getSession } from "@/lib/admin/api";
import { oneOf, param } from "@/lib/admin/listFilters";
import type { ListParams } from "@/lib/admin/types";
import { AccessDenied } from "../ui/AccessDenied";
import { UsersView } from "./UsersView";

const GROUPS = Object.keys(USER_GROUPS) as UserGroup[];

/** Checks access here; the browser reads the users. */
export async function Users({ searchParams }: { searchParams: Promise<ListParams> }) {
  const session = await getSession();
  if (!can(session, "users.read")) return <AccessDenied />;
  return (
    <UsersView
      group={oneOf(GROUPS, param(await searchParams, "group"))}
      currentUserId={session.user.id}
      canReadRoles={can(session, "roles.read")}
      canReadLogs={can(session, "audit.read")}
      canCreate={can(session, "users.create")}
      canUpdate={can(session, "users.update")}
    />
  );
}
