import type { Metadata } from "next";
import { Faq } from "@/components/faq/Faq";
import { HiringProcess } from "@/components/hiring/HiringProcess";
import { SharedHours } from "@/components/hours/SharedHours";
import { Pricing } from "@/components/process/Pricing";
import { Responsibilities } from "@/components/process/Responsibilities";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { pickFaqs } from "@/content/faqs";
import { LINKS } from "@/content/links";

export const metadata: Metadata = {
  title: "How it works",
  description: "How hiring with Farshore works, from the first call to a settled team member: the five steps, who does what, pricing and working hours.",
};

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title={<>Five steps, and <span className="text-accent">you make the decisions</span>.</>}
        text="We search, screen and handle the paperwork. You meet the candidates and choose who joins your team."
        accent="var(--green)"
      >
        <ButtonLink href={LINKS.book}>Book a free 20-min hiring call →</ButtonLink>
        <ButtonLink href="#hours" variant="ghost">Explore working hours</ButtonLink>
      </PageHero>
      <HiringProcess />
      <Responsibilities />
      <Pricing />
      <SharedHours />
      <Faq
        title={<>About <span className="text-accent">the process</span></>}
        items={pickFaqs("choice", "leaving", "compliance", "equipment", "visit")}
        allLink
      />
    </>
  );
}
