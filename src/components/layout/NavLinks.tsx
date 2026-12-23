"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "@/content/links";

/** The main links, with the current page marked. */
export function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return NAV.map(({ label, href }) => (
    <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={onNavigate}>
      {label}
    </Link>
  ));
}
