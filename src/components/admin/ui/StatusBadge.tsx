import { AdminIcon, type AdminIconName } from "@/components/icons/AdminIcon";
import type { Tone } from "./IconTile";

export function StatusBadge({ tone, icon, children }: { tone: Tone; icon?: AdminIconName; children: string }) {
  return <span className={`admin-badge is-${tone}`}>{icon && <AdminIcon name={icon} />}{children}</span>;
}
