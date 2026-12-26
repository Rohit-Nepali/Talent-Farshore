import type { ReactNode } from "react";
import { AdminIcon, type AdminIconName } from "@/components/icons/AdminIcon";

interface EmptyStateProps { icon: AdminIconName; title: string; text: string; children?: ReactNode }

export function EmptyState({ icon, title, text, children }: EmptyStateProps) {
  return (
    <div className="admin-empty">
      <span className="admin-empty-icon"><AdminIcon name={icon} /></span>
      <h2>{title}</h2>
      <p className="muted">{text}</p>
      {children}
    </div>
  );
}
