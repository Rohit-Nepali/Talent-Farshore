"use client";

import { useState, type ReactNode } from "react";
import type { AdminIconName } from "@/components/icons/AdminIcon";
import { Button } from "./Button";

interface ConfirmActionProps {
  /** The button that starts it, and the one that goes through with it. */
  label: string;
  labelIcon: AdminIconName;
  confirmLabel: string;
  confirmIcon: AdminIconName;
  keepLabel: string;
  keepIcon: AdminIconName;
  /** For a minor action: only the confirming button is red. */
  quiet?: boolean;
  pending: boolean;
  onConfirm: () => void;
  /** What will happen. */
  children: ReactNode;
}

/** A destructive action that explains itself before it runs. */
export function ConfirmAction({ label, labelIcon, confirmLabel, confirmIcon, keepLabel, keepIcon, quiet, pending, onConfirm, children }: ConfirmActionProps) {
  const [asking, setAsking] = useState(false);
  if (!asking) {
    return <Button variant={quiet ? "secondary" : "danger"} icon={labelIcon} label={label} disabled={pending} onClick={() => setAsking(true)} />;
  }
  return (
    <div className="admin-confirm" role="group" aria-label={label}>
      <p>{children}</p>
      <div className="admin-actions">
        <Button variant="danger" icon={confirmIcon} label={confirmLabel} loading={pending} onClick={onConfirm} />
        <Button variant="secondary" icon={keepIcon} label={keepLabel} autoFocus disabled={pending} onClick={() => setAsking(false)} />
      </div>
    </div>
  );
}
