import type { Metadata } from "next";
import { OurStory } from "@/components/company/OurStory";
import { Presence } from "@/components/company/Presence";
import { Promises } from "@/components/company/Promises";
import { TeamBand } from "@/components/company/TeamBand";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { LINKS } from "@/content/links";

export const metadata: Metadata = {
  title: "Company",
  description: "The Australian talent partner helping growing businesses hire engineers in Nepal, from screening and interviews to onboarding and payroll support.",
};

export default function CompanyPage() {
  return (
    <>
      <PageHero
        eyebrow="Company"
        title={<>Australian teams, <span className="text-accent">talent from Nepal</span>.</>}
        text="We connect Australian businesses with talented people in Nepal, supporting both sides from the first introduction to the work that follows."
        accent="var(--violet-light)"
      >
        <ButtonLink href={LINKS.book}>Book a free 20-min hiring call →</ButtonLink>
        <ButtonLink href={LINKS.why} variant="ghost">Compare your options</ButtonLink>
      </PageHero>
      <OurStory />
      <Promises />
      <TeamBand />
      <Presence />
    </>
  );
}
