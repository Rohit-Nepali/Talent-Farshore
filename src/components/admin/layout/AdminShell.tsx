"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { MenuButton } from "@/components/layout/MenuButton";
import { AdminIcon } from "@/components/icons/AdminIcon";
import { useMobileMenu } from "@/hooks/useMobileMenu";
import { AdminBreadcrumbs } from "./AdminBreadcrumbs";
import { LogoutButton } from "./LogoutButton";

const NAV_ID = "admin-nav";
/** Matches the breakpoint in admin.css. */
const DESKTOP = "(min-width: 901px)";

interface AdminShellProps { nav: ReactNode; account: ReactNode; children: ReactNode }

/** Sidebar on desktop. On phones the same element is a top bar whose navigation opens as a drawer. */
export function AdminShell({ nav, account, children }: AdminShellProps) {
  const [collapsed, setCollapsed] = useState(false);
  const { open, rootRef, buttonRef, toggle, close } = useMobileMenu(DESKTOP);
  const collapseLabel = collapsed ? "Expand sidebar" : "Collapse sidebar";
  return (
    <div className={`admin-shell ${collapsed ? "is-collapsed" : ""}`}>
      <a className="admin-skip" href="#admin-content">Skip to content</a>
      <header ref={rootRef} className="admin-sidebar">
        <Link href="/admin" className="admin-brand" aria-label="Farshore admin, dashboard" onClick={close}>
          <Image className="admin-logo" src="/assets/logo-white.svg" alt="" width={149} height={36} loading="eager" />
          <Image className="admin-mark" src="/assets/brand/mark.svg" alt="" width={34} height={27} loading="eager" />
        </Link>
        <button
          type="button"
          className="admin-collapse"
          aria-label={collapseLabel}
          title={collapseLabel}
          aria-expanded={!collapsed}
          aria-controls={NAV_ID}
          onClick={() => setCollapsed((value) => !value)}
        >
          <AdminIcon name={collapsed ? "expand" : "collapse"} />
        </button>
        <MenuButton ref={buttonRef} open={open} controls={NAV_ID} onClick={toggle} />
        <div
          id={NAV_ID}
          className={`admin-drawer ${open ? "is-open" : ""}`}
          onClick={(event) => event.target instanceof Element && event.target.closest("a") && close()}
        >
          {nav}
          <div className="admin-sidebar-end">
            <LogoutButton className="admin-nav-item">
              <AdminIcon name="logout" />
              <span>Log out</span>
            </LogoutButton>
          </div>
        </div>
      </header>
      <div className="admin-main">
        <div className="admin-topbar">
          <AdminBreadcrumbs />
          {account}
        </div>
        <main id="admin-content" tabIndex={-1}>{children}</main>
      </div>
    </div>
  );
}
