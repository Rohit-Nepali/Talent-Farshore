import Link from "next/link";
import { ADMIN_NAV } from "@/content/admin";
import { adminGet, can, getSession } from "@/lib/admin/api";
import type { OverviewCounts } from "@/lib/admin/types";
import { EmptyState } from "../ui/EmptyState";
import { CountPanel } from "./CountPanel";
import { RecentActivity } from "./RecentActivity";

export async function Dashboard() {
  const [session, { bookings, applications }] = await Promise.all([getSession(), adminGet<OverviewCounts>("/overview")]);
  if (session.permissions.length === 0) {
    return <EmptyState icon="lock" title="Your account has no permissions yet" text="Ask someone who manages admin users to give you a role." />;
  }
  const sections = ADMIN_NAV.filter(({ permission }) => permission && can(session, permission));
  return (
    <>
      {(bookings || applications) && (
        <div className="admin-counts">
          {bookings && (
            <CountPanel
              title="Bookings"
              href="/admin/bookings"
              pending={bookings.new}
              rows={[{ label: "Handled", value: bookings.handled }, { label: "Cancelled", value: bookings.cancelled }]}
            />
          )}
          {applications && (
            <CountPanel title="Applications" href="/admin/applications" pending={applications.new} rows={[{ label: "Handled", value: applications.handled }]} />
          )}
        </div>
      )}
      <div className="admin-dashboard-lower">
        {can(session, "audit.read") && <RecentActivity />}
        <nav aria-labelledby="quick-links">
          <h2 id="quick-links">Go to</h2>
          <ul className="admin-quick">
            {sections.map(({ href, label }) => <li key={href}><Link href={href}>{label}</Link></li>)}
          </ul>
        </nav>
      </div>
    </>
  );
}
