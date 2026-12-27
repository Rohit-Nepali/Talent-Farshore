"use client";

import { AdminIcon } from "@/components/icons/AdminIcon";
import { Button } from "./Button";

/** Production hides server error messages, so this covers the likely causes. */
export function AdminError({ retry }: { retry: () => void }) {
  return (
    <div className="admin-empty" role="alert">
      <span className="admin-empty-icon"><AdminIcon name="warning" /></span>
      <h2>This page couldn’t load</h2>
      <p className="muted">The admin service may be offline or busy. Wait a moment, then try again.</p>
      <Button icon="reset" label="Try again" onClick={() => retry()} />
    </div>
  );
}
