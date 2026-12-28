import Link from "next/link";
import { useCallback } from "react";
import { CHART_RANGES, type ChartRange } from "@/content/admin";
import { useAdminData } from "@/hooks/useAdminData";
import { axisTicks, countByRun, shiftDay } from "@/lib/admin/days";
import { count, shortDay, sydneyDay } from "@/lib/admin/format";
import { readSince } from "@/lib/admin/lists";
import { AdminData } from "../ui/AdminData";
import { TableSkeleton } from "../ui/TableSkeleton";
import { ActivityBars } from "./ActivityBars";

interface ActivityChartProps {
  range: ChartRange;
  /** Which of them this admin may read. */
  bookings: boolean;
  applications: boolean;
}

export function ActivityChart({ range, bookings, applications }: ActivityChartProps) {
  const load = useCallback(async (signal: AbortSignal) => {
    const { size, runs } = CHART_RANGES[range];
    const start = shiftDay(sydneyDay(new Date()), 1 - size * runs);
    const read = async (label: string, tone: "bookings" | "applications") => {
      const { items, nextCursor } = await readSince<{ id: string; createdAt: string }>(`/${tone}`, start, signal);
      const values = countByRun(items.map((row) => sydneyDay(row.createdAt)), start, size, runs);
      return { label, tone, values, total: items.length, partial: nextCursor !== null };
    };
    const series = await Promise.all([
      ...(bookings ? [read("Bookings", "bookings")] : []),
      ...(applications ? [read("Applications", "applications")] : []),
    ]);
    const labels = Array.from({ length: runs }, (_, run) => {
      const first = shiftDay(start, run * size);
      return { short: shortDay(first), full: size === 1 ? shortDay(first) : `${shortDay(first)} – ${shortDay(shiftDay(first, size - 1))}` };
    });
    return { series, labels };
  }, [range, bookings, applications]);
  const state = useAdminData(load);
  return (
    <section className="admin-panel" aria-labelledby="platform-activity">
      <div className="admin-panel-head">
        <h2 id="platform-activity">Platform activity</h2>
        <nav className="admin-segments" aria-label="Period">
          {Object.entries(CHART_RANGES).map(([key, { label }]) => (
            <Link key={key} href={`/admin?range=${key}`} scroll={false} aria-current={key === range ? "true" : undefined}>{label}</Link>
          ))}
        </nav>
      </div>
      <AdminData state={state} skeleton={<TableSkeleton />}>
        {({ series, labels }) => (
          <>
            <ul className="admin-legend">
              {series.map(({ label, tone, total }) => (
                <li key={tone}><i className={`is-${tone}`} aria-hidden="true" />{label} <strong>{count(total)}</strong></li>
              ))}
            </ul>
            {series.every(({ total }) => total === 0)
              ? <p className="admin-panel-empty muted">Nothing was received in this period.</p>
              : <ActivityBars series={series} labels={labels} ticks={axisTicks(Math.max(...series.flatMap(({ values }) => values)))} />}
            {series.filter(({ partial }) => partial).map(({ label, total }) => (
              <p key={label} className="admin-info">Only the newest {count(total)} {label.toLowerCase()} are counted, so earlier dates may be too low.</p>
            ))}
          </>
        )}
      </AdminData>
    </section>
  );
}
