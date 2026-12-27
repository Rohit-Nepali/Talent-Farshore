import Link from "next/link";
import type { ReactNode } from "react";
import type { AdminIconName } from "@/components/icons/AdminIcon";
import { count } from "@/lib/admin/format";
import { IconTile, type Tone } from "./IconTile";

interface StatCardProps {
  icon: AdminIconName;
  tone?: Tone;
  label: string;
  /** Null when the API doesn't share it with this admin. */
  value: number | null;
  href: string;
  wide?: boolean;
  /** The card's filter is the one in use. */
  current?: boolean;
  /** What the number means or is made of. */
  children: ReactNode;
}

export function StatCard({ icon, tone, label, value, href, wide, current, children }: StatCardProps) {
  return (
    <Link href={href} className={`admin-panel admin-stat ${wide ? "is-wide" : ""}`} aria-current={current ? "true" : undefined}>
      <span className="admin-stat-label"><IconTile icon={icon} tone={tone} />{label}</span>
      {value !== null && <strong className={value === 0 ? "muted" : undefined}>{count(value)}</strong>}
      <span className="admin-stat-hint muted">{children}</span>
    </Link>
  );
}
