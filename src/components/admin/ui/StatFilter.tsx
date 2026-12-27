import type { AdminIconName } from "@/components/icons/AdminIcon";
import type { Tone } from "./IconTile";
import { StatCard } from "./StatCard";

interface StatFilterProps {
  label: string;
  /** `value` is null when the API doesn't share it with this admin. */
  items: { label: string; icon: AdminIconName; tone: Tone; hint: string; value: number | null; href: string; current: boolean }[];
}

/** Totals that also filter the list below them. */
export function StatFilter({ label, items }: StatFilterProps) {
  return (
    <nav className="admin-stats" aria-label={label}>
      {items.map(({ hint, ...card }) => <StatCard key={card.label} {...card}>{hint}</StatCard>)}
    </nav>
  );
}
