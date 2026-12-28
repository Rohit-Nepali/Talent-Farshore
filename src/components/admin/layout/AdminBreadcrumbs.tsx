"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AdminIcon } from "@/components/icons/AdminIcon";
import { ADMIN_NAV, PROFILE_PAGE } from "@/content/admin";

export function AdminBreadcrumbs() {
  const pathname = usePathname();
  const current = [...ADMIN_NAV, PROFILE_PAGE].find((item) => item.href === pathname);
  if (!current) return null;
  return (
    <nav className="admin-crumbs" aria-label="Breadcrumb">
      {current.href !== "/admin" && (
        <>
          <Link href="/admin">Dashboard</Link>
          <AdminIcon name="chevronRight" />
        </>
      )}
      <span aria-current="page">{current.label}</span>
    </nav>
  );
}
