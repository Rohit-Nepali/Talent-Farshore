import type { Metadata } from "next";
import { Faq } from "@/components/faq/Faq";
import { SharedHours } from "@/components/hours/SharedHours";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { LINKS } from "@/content/links";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about employment, cost, working hours, replacements and intellectual property.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title={<>Good questions, <span className="text-accent">straight answers</span>.</>}
        text="Who employs your specialist, what it costs, which hours they work and what happens if someone leaves."
        accent="var(--cyan)"
      >
        <ButtonLink href={LINKS.book}>Book a free 20-min hiring call →</ButtonLink>
      </PageHero>
      <Faq />
      <SharedHours />
    </>
  );
}
