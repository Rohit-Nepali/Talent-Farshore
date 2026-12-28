import { CHART_RANGES, type ChartRange } from "@/content/admin";
import { can, getSession } from "@/lib/admin/api";
import { oneOf, param } from "@/lib/admin/listFilters";
import type { ListParams } from "@/lib/admin/types";
import { EmptyState } from "../ui/EmptyState";
import { DashboardView } from "./DashboardView";

const RANGES = Object.keys(CHART_RANGES) as ChartRange[];

/** Checks access here; the browser reads the numbers. */
export async function Dashboard({ searchParams }: { searchParams: Promise<ListParams> }) {
  const [session, params] = await Promise.all([getSession(), searchParams]);
  if (session.permissions.length === 0) {
    return <EmptyState icon="lock" title="Your account has no permissions yet" text="Ask someone who manages admin users to give you a role." />;
  }
  return <DashboardView range={oneOf(RANGES, param(params, "range")) ?? "30d"} canReadUsers={can(session, "users.read")} canAudit={can(session, "audit.read")} />;
}
