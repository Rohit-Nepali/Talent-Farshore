"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ADMIN_NAV } from "@/content/admin";

export function AdminBreadcrumbs() {
  const pathname = usePathname();
  const current = ADMIN_NAV.find((item) => item.href === pathname);
  if (!current || current.href === "/admin") return <p className="admin-crumbs">Dashboard</p>;
  return (
    <nav className="admin-crumbs" aria-label="Breadcrumb">
      <Link href="/admin">Dashboard</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{current.label}</span>
    </nav>
  );
}
