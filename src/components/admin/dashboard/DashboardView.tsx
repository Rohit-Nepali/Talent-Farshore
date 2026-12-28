"use client";

import { useCallback } from "react";
import type { ChartRange } from "@/content/admin";
import { useAdminData } from "@/hooks/useAdminData";
import { adminRead } from "@/lib/admin/request";
import type { AdminUser, OverviewCounts } from "@/lib/admin/types";
import { AdminData } from "../ui/AdminData";
import { TableSkeleton } from "../ui/TableSkeleton";
import { ActivityChart } from "./ActivityChart";
import { AttentionPanel } from "./AttentionPanel";
import { OverviewCards } from "./OverviewCards";
import { RecentActivity } from "./RecentActivity";

export function DashboardView({ range, canReadUsers, canAudit }: { range: ChartRange; canReadUsers: boolean; canAudit: boolean }) {
  const load = useCallback(
    (signal: AbortSignal) =>
      Promise.all([
        adminRead<OverviewCounts>("/overview", signal),
        canReadUsers ? adminRead<{ items: AdminUser[] }>("/users", signal) : null,
      ]),
    [canReadUsers],
  );
  const state = useAdminData(load);
  return (
    <AdminData state={state} skeleton={<TableSkeleton />}>
      {([overview, users]) => {
        const { bookings, applications } = overview;
        return (
          <div className="admin-dashboard">
            <OverviewCards overview={overview} users={users && users.items} />
            <div className="admin-split">
              {(bookings || applications) && <ActivityChart range={range} bookings={bookings !== null} applications={applications !== null} />}
              {(bookings || applications || canAudit) && <AttentionPanel overview={overview} canAudit={canAudit} />}
            </div>
            {canAudit && <RecentActivity />}
          </div>
        );
      }}
    </AdminData>
  );
}
