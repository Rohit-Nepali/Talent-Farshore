import { BrandMark } from "@/components/ui/BrandMark";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { LINKS } from "@/content/links";
// import { ReplayIntroButton } from "./ReplayIntroButton";

export function FooterCta() {
  return (
    <Reveal className="footer-cta">
      <BrandMark width={180} />
      <h2>Ready to add your <span className="text-accent">next engineer</span>?</h2>
      <ButtonLink href={LINKS.book}>Book a free 20-min call →</ButtonLink>
      {/* <ReplayIntroButton /> */}
    </Reveal>
  );
}
