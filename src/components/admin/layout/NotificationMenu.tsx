"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AdminIcon } from "@/components/icons/AdminIcon";
import { ADMIN_CHANGED } from "@/hooks/useAdminAction";
import { useAdminData } from "@/hooks/useAdminData";
import { count } from "@/lib/admin/format";
import { adminRead, adminRequest } from "@/lib/admin/request";
import type { NotificationGroup, Notifications } from "@/lib/admin/types";
import { Button } from "../ui/Button";
import { IconTile } from "../ui/IconTile";
import { HeaderMenu } from "./HeaderMenu";

const REFRESH_MS = 60_000;
const GROUPS = [
  { key: "bookings", label: "New bookings", one: "booking request is waiting for your response", many: "booking requests are waiting for your response", href: "/admin/bookings?status=NEW" },
  { key: "applications", label: "New applications", one: "application is waiting for your review", many: "applications are waiting for your review", href: "/admin/applications?status=NEW" },
] as const;

const load = (signal: AbortSignal) => adminRead<Notifications>("/notifications", signal);

/** New bookings and applications. The bell counts the ones this admin hasn't read; reading one doesn't handle it. */
export function NotificationMenu() {
  const { data, error, reload } = useAdminData(load);
  const [pending, setPending] = useState(false);
  const [readError, setReadError] = useState<string | null>(null);

  useEffect(() => {
    const refresh = () => {
      if (document.visibilityState === "visible") void reload();
    };
    const timer = setInterval(refresh, REFRESH_MS);
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener(ADMIN_CHANGED, refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener(ADMIN_CHANGED, refresh);
    };
  }, [reload]);

  const waiting = GROUPS.flatMap((group) => {
    const counts = data?.[group.key];
    return counts && counts.waiting > 0 ? [{ ...group, ...counts }] : [];
  });
  const unread = waiting.filter((group) => group.unread > 0);
  const total = unread.reduce((sum, group) => sum + group.unread, 0);

  const wait = async (work: () => Promise<void>) => {
    setPending(true);
    await work();
    setPending(false);
  };
  const markRead = (groups: NotificationGroup[]) =>
    wait(async () => {
      const result = await adminRequest("POST", "/notifications/read", { groups, until: data?.asOf });
      setReadError(result.ok ? null : result.message);
      await reload();
    });

  const badge = total > 0 ? count(total) : error && !data ? "!" : null;
  const summary = data ? (total > 0 ? `${count(total)} unread` : "none unread") : error ? "couldn’t load" : "loading";
  return (
    <HeaderMenu
      button={
        <>
          <AdminIcon name="bell" />
          <span className="admin-sr">Notifications: {summary}</span>
          {badge && <span className="admin-bell-count" aria-hidden="true">{badge}</span>}
        </>
      }
    >
      <p role="status">
        <strong>Notifications</strong>
        <span className="muted">{data && waiting.length === 0 ? "Nothing is waiting for a reply." : summary.charAt(0).toUpperCase() + summary.slice(1)}</span>
      </p>
      {waiting.length > 0 && (
        <ul className="admin-notices">
          {waiting.map(({ key, label, waiting: value, unread: fresh, one, many, href }) => (
            <li key={key}>
              <Link href={href} className="admin-menu-item" onClick={() => { if (fresh > 0) void markRead([key]); }}>
                <IconTile icon={key} />
                <span className="admin-notice-text"><strong>{label}</strong><span className="muted">{count(value)} {value === 1 ? one : many}</span></span>
                {fresh > 0 && <span className="admin-badge is-new">{count(fresh)}<span className="admin-sr"> unread</span></span>}
              </Link>
            </li>
          ))}
        </ul>
      )}
      {readError && <p className="admin-error" role="alert">Not marked as read. {readError}</p>}
      {error && <p className="admin-error" role="alert">{data && "These counts may be out of date. "}{error}</p>}
      {(error || unread.length > 0) && (
        <div className="admin-menu-foot">
          {error
            ? <Button variant="secondary" icon="reset" label="Try again" loading={pending} onClick={() => wait(reload)} />
            : <Button variant="secondary" icon="check" label="Mark all as read" loading={pending} onClick={() => markRead(unread.map(({ key }) => key))} />}
        </div>
      )}
    </HeaderMenu>
  );
}
