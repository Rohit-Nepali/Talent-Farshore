import Link from "next/link";
import { count } from "@/lib/admin/format";

interface StatFilterProps {
  label: string;
  /** `value` is null when the API doesn't share it with this admin. */
  items: { label: string; value: number | null; href: string; current: boolean }[];
}

/** Totals that also filter the list below them. */
export function StatFilter({ label, items }: StatFilterProps) {
  return (
    <nav className="admin-stats" aria-label={label}>
      {items.map(({ label: name, value, href, current }) => (
        <Link key={name} href={href} aria-current={current ? "true" : undefined}>
          <span>{name}</span>
          {value !== null && <strong>{count(value)}</strong>}
        </Link>
      ))}
    </nav>
  );
}
