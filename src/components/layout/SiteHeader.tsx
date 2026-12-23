"use client";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { LINKS } from "@/content/links";
import { useMobileMenu } from "@/hooks/useMobileMenu";
import { useScrolledPast } from "@/hooks/useScrolledPast";
import { HEADER_SOLID_AT } from "@/lib/motion";
import { Brand } from "./Brand";
import { MainNav } from "./MainNav";
import { MenuButton } from "./MenuButton";
import { MobileMenu } from "./MobileMenu";

const MENU_ID = "mobile-menu";
/** Matches the breakpoint in header.css. */
const DESKTOP = "(min-width: 901px)";

export function SiteHeader() {
  const scrolled = useScrolledPast(HEADER_SOLID_AT);
  const { open, rootRef, buttonRef, toggle, close } = useMobileMenu(DESKTOP);
  return (
    <header ref={rootRef} className={`site-header ${scrolled || open ? "is-solid" : ""}`}>
      <div className="wrap header-bar">
        <Brand />
        <MainNav />
        <ButtonLink href={LINKS.book}>Book a free call</ButtonLink>
        <MenuButton ref={buttonRef} open={open} controls={MENU_ID} onClick={toggle} />
      </div>
      <MobileMenu id={MENU_ID} open={open} onNavigate={close} />
    </header>
  );
}
