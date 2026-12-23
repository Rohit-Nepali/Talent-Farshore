import { ButtonLink } from "@/components/ui/ButtonLink";
import { LINKS } from "@/content/links";
import { cssVars } from "@/lib/cssVars";

export function HeroActions() {
  return (
    <p className="hero-actions enter" style={cssVars({ "--delay": "1.5s" })}>
      <ButtonLink href={LINKS.book}>Book a free 20-min hiring call →</ButtonLink>
      <a className="btn btn-ghost" href="#talent">
        Browse specialists
      </a>
    </p>
  );
}
