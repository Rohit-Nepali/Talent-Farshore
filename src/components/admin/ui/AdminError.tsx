"use client";

import { useTransition } from "react";
import { AdminIcon } from "@/components/icons/AdminIcon";
import { Button } from "./Button";

interface AdminErrorProps {
  retry: () => void | Promise<void>;
  title?: string;
  /** Production hides server error messages, so the default covers the likely causes. */
  message?: string;
}

export function AdminError({
  retry,
  title = "This page couldn’t load",
  message = "The admin service may be offline or busy. Wait a moment, then try again.",
}: AdminErrorProps) {
  const [pending, startTransition] = useTransition();
  return (
    <div className="admin-empty" role="alert">
      <span className="admin-empty-icon"><AdminIcon name="warning" /></span>
      <h2>{title}</h2>
      <p className="muted">{message}</p>
      <Button icon="reset" label="Try again" loading={pending} onClick={() => startTransition(async () => { await retry(); })} />
    </div>
  );
}
