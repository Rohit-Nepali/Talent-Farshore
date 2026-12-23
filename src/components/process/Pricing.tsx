import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { LINKS } from "@/content/links";
import { PRICING_POINTS } from "@/content/process";

export function Pricing() {
  return (
    <section id="pricing" className="pricing">
      <div className="wrap">
        <Reveal as="h2">How <span className="text-accent">pricing</span> works</Reveal>
        <p className="section-intro">
          Simple and agreed before the search begins. We’ll give you a quote for your role after the
          hiring call.
        </p>
        <div className="pricing-grid">
          {PRICING_POINTS.map(({ icon, title, text }, index) => (
            <Reveal key={icon} delay={index * 0.12}>
              <Image src={`/assets/icons/pricing/${icon}.svg`} alt="" width={32} height={32} />
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
        <p className="pricing-action">
          <ButtonLink href={LINKS.book}>Get a quote on a free call →</ButtonLink>
        </p>
      </div>
    </section>
  );
}
