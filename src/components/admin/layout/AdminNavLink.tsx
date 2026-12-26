"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AdminIcon, type AdminIconName } from "@/components/icons/AdminIcon";

export function AdminNavLink({ href, label, icon }: { href: string; label: string; icon: AdminIconName }) {
  const active = usePathname() === href;
  return (
    <Link href={href} className="admin-nav-item" title={label} aria-current={active ? "page" : undefined}>
      <AdminIcon name={icon} />
      <span>{label}</span>
    </Link>
  );
}
