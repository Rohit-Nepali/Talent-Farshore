"use client";

import { useState, type ReactNode } from "react";
import { adminRequest, leaveTo } from "@/lib/admin/request";

export function LogoutButton({ className, children }: { className: string; children: ReactNode }) {
  const [state, setState] = useState<"idle" | "pending" | "failed">("idle");

  const logOut = async () => {
    setState("pending");
    const result = await adminRequest("POST", "/auth/logout");
    if (result.ok) leaveTo("/admin/login");
    else setState("failed");
  };
  return (
    <>
      <button type="button" className={className} title="Log out" disabled={state === "pending"} onClick={logOut}>
        {children}
      </button>
      {state === "failed" && <p className="admin-error" role="alert">You’re still signed in. Try again.</p>}
    </>
  );
}
