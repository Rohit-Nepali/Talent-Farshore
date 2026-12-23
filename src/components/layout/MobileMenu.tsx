import Link from "next/link";
import { LINKS } from "@/content/links";
import { NavLinks } from "./NavLinks";

export function MobileMenu({ id, open, onNavigate }: { id: string; open: boolean; onNavigate: () => void }) {
  return (
    <div id={id} className={`mobile-menu ${open ? "is-open" : ""}`} inert={!open}>
      <nav className="wrap" aria-label="Mobile">
        <NavLinks onNavigate={onNavigate} />
        <Link className="btn" href={LINKS.book} onClick={onNavigate}>
          Book a free call
        </Link>
      </nav>
    </div>
  );
}
