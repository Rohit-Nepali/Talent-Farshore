"use client";

import { useState, type ReactNode } from "react";

interface ConfirmActionProps {
  /** The button that starts it, and the one that goes through with it. */
  label: string;
  confirmLabel: string;
  keepLabel: string;
  pending: boolean;
  onConfirm: () => void;
  /** What will happen. */
  children: ReactNode;
}

/** A destructive action that explains itself before it runs. */
export function ConfirmAction({ label, confirmLabel, keepLabel, pending, onConfirm, children }: ConfirmActionProps) {
  const [asking, setAsking] = useState(false);
  if (!asking) {
    return <button type="button" className="btn btn-danger-outline" disabled={pending} onClick={() => setAsking(true)}>{label}</button>;
  }
  return (
    <div className="admin-confirm" role="group" aria-label={label}>
      <p>{children}</p>
      <div className="admin-actions">
        <button type="button" className="btn btn-danger" disabled={pending} onClick={onConfirm}>
          {pending ? "Working…" : confirmLabel}
        </button>
        <button type="button" className="btn btn-outline" autoFocus disabled={pending} onClick={() => setAsking(false)}>{keepLabel}</button>
      </div>
    </div>
  );
}
