"use client";

import { useCallback } from "react";
import { ROLE_STYLES } from "@/content/admin";
import { useAdminData } from "@/hooks/useAdminData";
import { adminRead } from "@/lib/admin/request";
import type { AdminUser, Role } from "@/lib/admin/types";
import { AdminError } from "../ui/AdminError";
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
  const { data, error, reload } = useAdminData(load);
  if (!data) return error ? <AdminError message={error} retry={reload} /> : <RolesSkeleton />;

  const [{ items }, users] = data;
  const sorted = [...items].sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
  return (
    <>
      {error && <AdminError title="This list may be out of date" message={error} retry={reload} />}
      <RoleCards roles={sorted} users={users && users.items} canManage={canManage} reload={reload} />
    </>
  );
}
