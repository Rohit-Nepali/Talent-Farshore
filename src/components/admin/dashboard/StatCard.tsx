import Link from "next/link";
import type { ReactNode } from "react";
import { AdminIcon, type AdminIconName } from "@/components/icons/AdminIcon";
import { count } from "@/lib/admin/format";

interface StatCardProps {
  icon: AdminIconName;
  label: string;
  value: number;
  href: string;
  wide?: boolean;
  /** What the number is made of. */
  children: ReactNode;
}

export function StatCard({ icon, label, value, href, wide, children }: StatCardProps) {
  return (
    <Link href={href} className={`admin-panel admin-stat ${wide ? "is-wide" : ""}`}>
      <span className="admin-stat-label"><span className="admin-chip"><AdminIcon name={icon} /></span>{label}</span>
      <strong>{count(value)}</strong>
      <span className="muted">{children}</span>
    </Link>
  );
}
