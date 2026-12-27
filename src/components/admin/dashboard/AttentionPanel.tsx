import Link from "next/link";
import { AdminIcon, type AdminIconName } from "@/components/icons/AdminIcon";
import { LOGIN_FAILED } from "@/lib/admin/audit";
import { shiftDay } from "@/lib/admin/days";
import { count, sydneyDay } from "@/lib/admin/format";
import { hrefWith } from "@/lib/admin/listFilters";
import { readSince } from "@/lib/admin/lists";
import type { AuditLog, OverviewCounts } from "@/lib/admin/types";
import { IconTile } from "../ui/IconTile";

interface AttentionItem { icon: AdminIconName; title: string; text: string; value: string; href: string; urgent?: boolean }

export async function AttentionPanel({ overview, canAudit }: { overview: OverviewCounts; canAudit: boolean }) {
  const { bookings, applications } = overview;
  const from = shiftDay(sydneyDay(new Date()), -6);
  const failed = canAudit ? await readSince<AuditLog>("/audit-logs", from, (log) => log.action === LOGIN_FAILED) : null;

  const items: AttentionItem[] = [];
  if (bookings?.new) {
    items.push({ icon: "bookings", title: "New bookings", text: "Call requests to reply to", value: count(bookings.new), href: "/admin/bookings?status=NEW" });
  }
  if (applications?.new) {
    items.push({ icon: "applications", title: "New applications", text: "Specialists to review", value: count(applications.new), href: "/admin/applications?status=NEW" });
  }
  if (failed && failed.items.length > 0) {
    items.push({
      icon: "shieldAlert",
      title: "Failed sign-ins",
      text: "In the last 7 days",
      // There may be more than one view is allowed to read.
      value: `${count(failed.items.length)}${failed.nextCursor ? "+" : ""}`,
      href: hrefWith("/admin/audit-logs", { action: LOGIN_FAILED, from }),
      urgent: true,
    });
  }
  return (
    <section id="needs-attention" className="admin-panel" aria-labelledby="attention-title">
      <div className="admin-panel-head"><h2 id="attention-title">Needs attention</h2></div>
      {items.length === 0 ? (
        <p className="admin-panel-empty muted">You’re up to date. Nothing needs attention.</p>
      ) : (
        <ul className="admin-attention">
          {items.map(({ icon, title, text, value, href, urgent }) => (
            <li key={title}>
              <Link href={href}>
                <IconTile icon={icon} tone={urgent ? "failed" : "new"} />
                <span><strong>{title}</strong><span className="muted">{text}</span></span>
                <b>{value}</b>
                <AdminIcon name="chevronRight" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
