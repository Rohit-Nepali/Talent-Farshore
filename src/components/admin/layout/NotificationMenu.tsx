import Link from "next/link";
import { AdminIcon } from "@/components/icons/AdminIcon";
import { getOverview } from "@/lib/admin/api";
import { count } from "@/lib/admin/format";
import { IconTile } from "../ui/IconTile";
import { HeaderMenu } from "./HeaderMenu";

/** New bookings and applications. Absent when this admin may read neither. */
export async function NotificationMenu() {
  const { bookings, applications } = await getOverview();
  if (!bookings && !applications) return null;
  const items = [
    { label: "New bookings", value: bookings?.new ?? 0, one: "booking request is waiting for your response", many: "booking requests are waiting for your response", href: "/admin/bookings?status=NEW", icon: "bookings" },
    { label: "New applications", value: applications?.new ?? 0, one: "application is waiting for your review", many: "applications are waiting for your review", href: "/admin/applications?status=NEW", icon: "applications" },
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
      {total > 0 && (
        <ul className="admin-notices">
          {waiting.map(({ label, value, one, many, href, icon }) => (
            <li key={href}>
              <Link href={href} className="admin-menu-item">
                <IconTile icon={icon} />
                <span className="admin-notice-text"><strong>{label}</strong><span className="muted">{count(value)} {value === 1 ? one : many}</span></span>
                {/* The line above already says the number. */}
                <span className="admin-badge is-new" aria-hidden="true">{count(value)}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </HeaderMenu>
  );
}
