import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: "outline" | "ghost";
  label?: string;
}

export function ButtonLink({ href, children, variant, label }: ButtonLinkProps) {
  return (
    <Link className={variant ? `btn btn-${variant}` : "btn"} href={href} aria-label={label}>
      {children}
    </Link>
  );
}
