"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AdminIcon } from "@/components/icons/AdminIcon";
import { ADMIN_NAV } from "@/content/admin";

/** Nothing on the dashboard, which is where the trail starts. */
export function AdminBreadcrumbs() {
  const pathname = usePathname();
  const current = ADMIN_NAV.find((item) => item.href === pathname);
  if (!current || current.href === "/admin") return null;
  return (
    <nav className="admin-crumbs" aria-label="Breadcrumb">
      <Link href="/admin">Dashboard</Link>
      <AdminIcon name="chevronRight" />
      <span aria-current="page">{current.label}</span>
    </nav>
  );
}
