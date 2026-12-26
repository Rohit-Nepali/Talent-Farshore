"use client";

import { useId, type FocusEvent, type ReactNode, type RefObject } from "react";
import { useMobileMenu } from "@/hooks/useMobileMenu";

/** Matches the breakpoint in admin.css. */
const DESKTOP = "(min-width: 901px)";

/** A button in the top bar that opens a panel under it. Following a link inside closes it. */
export function HeaderMenu({ button, children }: { button: ReactNode; children: ReactNode }) {
  const { open, rootRef, buttonRef, toggle, close } = useMobileMenu(DESKTOP);
  const panelId = useId();
  const closeOnTabOut = (event: FocusEvent<HTMLDivElement>) => {
    // Null when a click lands on plain text or the window loses focus, which should not close it.
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
  };
  return (
    <div ref={rootRef as RefObject<HTMLDivElement | null>} className="admin-menu" onBlur={closeOnTabOut}>
      <button ref={buttonRef} type="button" className="admin-menu-button" aria-expanded={open} aria-controls={panelId} onClick={toggle}>
        {button}
      </button>
      <div
        id={panelId}
        className={`admin-menu-panel ${open ? "is-open" : ""}`}
        onClick={(event) => event.target instanceof Element && event.target.closest("a") && close()}
      >
        {children}
      </div>
    </div>
  );
}
