import type { ReactNode } from "react";
import { AdminIcon, type AdminIconName } from "@/components/icons/AdminIcon";

interface DetailRowProps { icon: AdminIconName; label: string; children: ReactNode }

/** One fact in a side panel. Goes inside `<dl className="admin-details">`. */
export function DetailRow({ icon, label, children }: DetailRowProps) {
  return <div><dt><AdminIcon name={icon} />{label}</dt><dd>{children}</dd></div>;
}
