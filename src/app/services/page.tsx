import type { Metadata } from "next";
import { Problems } from "@/components/problems/Problems";
import { Services } from "@/components/services/Services";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { WorkStory } from "@/components/work/WorkStory";
import { LINKS } from "@/content/links";

export const metadata: Metadata = {
  title: "Services",
  description: "Talent recruitment, staff augmentation and product development from Nepal for Australian teams.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={<>Three ways to <span className="text-accent">build your team</span>.</>}
        text="Hire a specialist, add someone to your team or have us build the product. We recruit them and run their payroll and employment."
        accent="var(--cyan)"
      >
        <ButtonLink href={LINKS.book}>Book a free 20-min hiring call →</ButtonLink>
        <ButtonLink href="/how-it-works" variant="ghost">See how it works</ButtonLink>
      </PageHero>
      <Services standalone />
      {/* <Problems /> */}
      <WorkStory />
    </>
  );
}
