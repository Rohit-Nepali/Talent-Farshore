import { USER_GROUPS, type UserGroup } from "@/content/admin";
import { adminGet, can, getSession } from "@/lib/admin/api";
import { shiftDay } from "@/lib/admin/days";
import { sydneyDay } from "@/lib/admin/format";
import { hrefWith, oneOf, param } from "@/lib/admin/listFilters";
import type { AdminUser, AuditLog, CursorPage, ListParams, Role } from "@/lib/admin/types";
import { AccessDenied } from "../ui/AccessDenied";
import { StatFilter } from "../ui/StatFilter";
import { UsersTable } from "./UsersTable";

const PATH = "/admin/users";
const GROUPS = Object.keys(USER_GROUPS) as UserGroup[];

export async function Users({ searchParams }: { searchParams: Promise<ListParams> }) {
  const session = await getSession();
  if (!can(session, "users.read")) return <AccessDenied />;
  const group = oneOf(GROUPS, param(await searchParams, "group"));
  const [{ items: users }, roles, logs] = await Promise.all([
    adminGet<{ items: AdminUser[] }>("/users"),
    can(session, "roles.read") ? adminGet<{ items: Role[] }>("/roles") : null,
    can(session, "audit.read") ? adminGet<CursorPage<AuditLog>>("/audit-logs?limit=100") : null,
  ]);
  const recentStart = shiftDay(sydneyDay(new Date()), -29);
  const members: Record<UserGroup, AdminUser[]> = {
    active: users.filter((user) => !user.disabledAt),
    disabled: users.filter((user) => user.disabledAt),
    recent: users.filter((user) => sydneyDay(user.createdAt) >= recentStart),
  };
  return (
    <>
      <StatFilter
        label="Filter users"
        items={[
          { label: "Total", icon: "users", tone: "new", hint: "Everyone with access", value: users.length, href: PATH, current: !group },
          ...GROUPS.map((key) => ({ ...USER_GROUPS[key], value: members[key].length, href: hrefWith(PATH, { group: key }), current: key === group })),
        ]}
      />
      <UsersTable
        users={group ? members[group] : users}
        roles={roles && roles.items}
        logs={logs && logs.items}
        currentUserId={session.user.id}
        canCreate={can(session, "users.create")}
        canUpdate={can(session, "users.update")}
      />
    </>
  );
}
