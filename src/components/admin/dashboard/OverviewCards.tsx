import { adminGet } from "@/lib/admin/api";
import { count } from "@/lib/admin/format";
import type { AdminUser, OverviewCounts } from "@/lib/admin/types";
import { StatCard } from "../ui/StatCard";
import { BookingsCard } from "./BookingsCard";

/** One large card beside a wide one and two small ones. Cards this admin may not see are left out. */
export async function OverviewCards({ overview, canReadUsers }: { overview: OverviewCounts; canReadUsers: boolean }) {
  const { bookings, applications } = overview;
  const users = canReadUsers ? (await adminGet<{ items: AdminUser[] }>("/users")).items : null;
  const disabled = users?.filter((user) => user.disabledAt).length ?? 0;
  if (!bookings && !applications && !users) return null;
  return (
    <div className="admin-overview">
      {bookings && <BookingsCard counts={bookings} />}
      <div className="admin-overview-side">
        {applications && (
          <StatCard wide icon="applications" label="Applications" value={applications.new + applications.handled} href="/admin/applications">
            {count(applications.new)} new, {count(applications.handled)} handled
          </StatCard>
        )}
        {users && (
          <StatCard icon="users" label="Registered users" value={users.length} href="/admin/users">
            {count(users.length - disabled)} active, {count(disabled)} disabled
          </StatCard>
        )}
        {(bookings || applications) && (
          <StatCard icon="clock" label="Pending actions" value={(bookings?.new ?? 0) + (applications?.new ?? 0)} href="#needs-attention">
            Waiting for a reply
          </StatCard>
        )}
      </div>
    </div>
  );
}
