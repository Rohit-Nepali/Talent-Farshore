"use client";

import { useCallback } from "react";
import { ROLE_STYLES } from "@/content/admin";
import { useAdminData } from "@/hooks/useAdminData";
import { adminRead } from "@/lib/admin/request";
import type { AdminUser, Role } from "@/lib/admin/types";
import { AdminData } from "../ui/AdminData";
import { RoleCards } from "./RoleCards";
import { RolesSkeleton } from "./RolesSkeleton";

const BUILT_IN = Object.keys(ROLE_STYLES);
const rank = ({ key }: Role) => (BUILT_IN.includes(key) ? BUILT_IN.indexOf(key) : BUILT_IN.length);

export function RolesView({ canReadUsers, canManage }: { canReadUsers: boolean; canManage: boolean }) {
  const load = useCallback(
    (signal: AbortSignal) =>
      Promise.all([
        adminRead<{ items: Role[] }>("/roles", signal),
        canReadUsers ? adminRead<{ items: AdminUser[] }>("/users", signal) : null,
      ]),
    [canReadUsers],
  );
  const state = useAdminData(load);
  return (
    <AdminData state={state} skeleton={<RolesSkeleton />}>
      {([{ items }, users]) => (
        <RoleCards
          roles={[...items].sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name))}
          users={users && users.items}
          canManage={canManage}
          reload={state.reload}
        />
      )}
    </AdminData>
  );
}
