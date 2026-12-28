"use client";

import { useCallback } from "react";
import { USER_GROUPS, type UserGroup } from "@/content/admin";
import { useAdminData } from "@/hooks/useAdminData";
import { shiftDay } from "@/lib/admin/days";
import { sydneyDay } from "@/lib/admin/format";
import { hrefWith } from "@/lib/admin/listFilters";
import { adminRead } from "@/lib/admin/request";
import type { AdminUser, AuditLog, CursorPage, Role } from "@/lib/admin/types";
import { AdminData } from "../ui/AdminData";
import { StatFilter } from "../ui/StatFilter";
import { TableSkeleton } from "../ui/TableSkeleton";
import { UsersTable } from "./UsersTable";

const PATH = "/admin/users";
const GROUPS = Object.keys(USER_GROUPS) as UserGroup[];

interface UsersViewProps {
  group: UserGroup | undefined;
  currentUserId: string;
  canReadRoles: boolean;
  canReadLogs: boolean;
  canCreate: boolean;
  canUpdate: boolean;
}

export function UsersView({ group, currentUserId, canReadRoles, canReadLogs, canCreate, canUpdate }: UsersViewProps) {
  const load = useCallback(
    (signal: AbortSignal) =>
      Promise.all([
        adminRead<{ items: AdminUser[] }>("/users", signal),
        canReadRoles ? adminRead<{ items: Role[] }>("/roles", signal) : null,
        canReadLogs ? adminRead<CursorPage<AuditLog>>("/audit-logs?limit=100", signal) : null,
      ]),
    [canReadRoles, canReadLogs],
  );
  const state = useAdminData(load);
  return (
    <AdminData state={state} skeleton={<TableSkeleton stats={4} tools="toolbar" />}>
      {([{ items: users }, roles, logs]) => {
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
              currentUserId={currentUserId}
              canCreate={canCreate}
              canUpdate={canUpdate}
              reload={state.reload}
            />
          </>
        );
      }}
    </AdminData>
  );
}
