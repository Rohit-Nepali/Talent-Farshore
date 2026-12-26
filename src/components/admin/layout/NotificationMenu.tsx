import Link from "next/link";
import { AdminIcon } from "@/components/icons/AdminIcon";
import { getOverview } from "@/lib/admin/api";
import { count } from "@/lib/admin/format";
import { HeaderMenu } from "./HeaderMenu";

/** New bookings and applications. Absent when this admin may read neither. */
export async function NotificationMenu() {
  const { bookings, applications } = await getOverview();
  if (!bookings && !applications) return null;
  const items = [
    { label: "New bookings", value: bookings?.new ?? 0, href: "/admin/bookings?status=NEW", icon: "bookings" },
    { label: "New applications", value: applications?.new ?? 0, href: "/admin/applications?status=NEW", icon: "applications" },
  ] as const;
  const waiting = items.filter(({ value }) => value > 0);
  const total = waiting.reduce((sum, { value }) => sum + value, 0);
  return (
    <HeaderMenu
      button={
        <>
          <AdminIcon name="bell" />
          <span className="admin-sr">Notifications: </span>
          {total > 0 ? <span className="admin-bell-count">{count(total)}</span> : <span className="admin-sr">none</span>}
        </>
      }
    >
      <p><strong>Notifications</strong>{total === 0 && <span className="muted">Nothing is waiting for a reply.</span>}</p>
      {waiting.map(({ label, value, href, icon }) => (
        <Link key={href} href={href} className="admin-menu-item">
          <AdminIcon name={icon} />
          {label}
          <strong>{count(value)}</strong>
        </Link>
      ))}
    </HeaderMenu>
  );
}
