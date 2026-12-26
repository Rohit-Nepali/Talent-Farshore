import { Suspense } from "react";
import { CHART_RANGES, type ChartRange } from "@/content/admin";
import { can, getOverview, getSession } from "@/lib/admin/api";
import { oneOf, param } from "@/lib/admin/listFilters";
import type { ListParams } from "@/lib/admin/types";
import { EmptyState } from "../ui/EmptyState";
import { TableSkeleton } from "../ui/TableSkeleton";
import { ActivityChart } from "./ActivityChart";
import { AttentionPanel } from "./AttentionPanel";
import { OverviewCards } from "./OverviewCards";
import { RecentActivity } from "./RecentActivity";

const RANGES = Object.keys(CHART_RANGES) as ChartRange[];

export async function Dashboard({ searchParams }: { searchParams: Promise<ListParams> }) {
  const [session, overview, params] = await Promise.all([getSession(), getOverview(), searchParams]);
  if (session.permissions.length === 0) {
    return <EmptyState icon="lock" title="Your account has no permissions yet" text="Ask someone who manages admin users to give you a role." />;
  }
  const { bookings, applications } = overview;
  const canAudit = can(session, "audit.read");
  return (
    <div className="admin-dashboard">
      <OverviewCards overview={overview} canReadUsers={can(session, "users.read")} />
      <div className="admin-split">
        {(bookings || applications) && (
          <Suspense fallback={<TableSkeleton />}>
            <ActivityChart range={oneOf(RANGES, param(params, "range")) ?? "30d"} bookings={bookings !== null} applications={applications !== null} />
          </Suspense>
        )}
        {(bookings || applications || canAudit) && (
          <Suspense fallback={<TableSkeleton />}><AttentionPanel overview={overview} canAudit={canAudit} /></Suspense>
        )}
      </div>
      {canAudit && <Suspense fallback={<TableSkeleton />}><RecentActivity /></Suspense>}
    </div>
  );
}
