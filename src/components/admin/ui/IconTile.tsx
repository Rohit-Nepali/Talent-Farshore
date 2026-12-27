import { AdminIcon, type AdminIconName } from "@/components/icons/AdminIcon";

/** The meaning of a colour, shared by icon tiles and badges: blue, green, grey, purple and red. */
export type Tone = "new" | "done" | "off" | "system" | "failed";

/** An icon on a tinted square. Where it sits decides its size. */
export function IconTile({ icon, tone = "new" }: { icon: AdminIconName; tone?: Tone }) {
  return <span className={`admin-chip is-${tone}`}><AdminIcon name={icon} /></span>;
}
