"use client";

import { useId, type FocusEvent, type RefObject } from "react";
import { AdminIcon } from "@/components/icons/AdminIcon";
import { useMobileMenu } from "@/hooks/useMobileMenu";
import { LogoutButton } from "./LogoutButton";

/** Matches the breakpoint in admin.css. */
const DESKTOP = "(min-width: 901px)";

export function ProfileMenu({ email, roles }: { email: string; roles: string }) {
  const { open, rootRef, buttonRef, toggle, close } = useMobileMenu(DESKTOP);
  const panelId = useId();
  const closeOnTabOut = (event: FocusEvent<HTMLDivElement>) => {
    // Null when a click lands on plain text or the window loses focus, which should not close it.
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
  };
  return (
    <div ref={rootRef as RefObject<HTMLDivElement | null>} className="admin-profile" onBlur={closeOnTabOut}>
      <button ref={buttonRef} type="button" className="admin-profile-button" aria-expanded={open} aria-controls={panelId} onClick={toggle}>
        <span className="admin-avatar" aria-hidden="true">{email.charAt(0).toUpperCase()}</span>
        <span className="admin-sr">Account: </span>
        <span className="admin-profile-email">{email}</span>
        <AdminIcon name="chevronDown" />
      </button>
      <div id={panelId} className={`admin-profile-menu ${open ? "is-open" : ""}`}>
        <p><strong>{email}</strong><span className="muted">{roles}</span></p>
        <LogoutButton className="admin-menu-item">
          <AdminIcon name="logout" />
          Log out
        </LogoutButton>
      </div>
    </div>
  );
}
