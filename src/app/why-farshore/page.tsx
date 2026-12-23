import type { Metadata } from "next";
import { Cases } from "@/components/cases/Cases";
import { Clients } from "@/components/clients/Clients";
import { Comparison } from "@/components/comparison/Comparison";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { LINKS } from "@/content/links";

export const metadata: Metadata = {
  title: "Why Farshore",
  description: "How Farshore compares with hiring locally or using a freelance marketplace.",
};

export default function WhyFarshorePage() {
  return (
    <>
      <PageHero
        eyebrow="Why Farshore"
        title={<>Full-time people, <span className="text-accent">without the overhead</span>.</>}
        text="You direct the daily work. We employ your specialist in Nepal and look after their contract, payroll, leave and HR."
        accent="var(--violet-light)"
      >
        <ButtonLink href={LINKS.book}>Book a free 20-min hiring call →</ButtonLink>
        <ButtonLink href="/talent" variant="ghost">Browse specialists</ButtonLink>
      </PageHero>
      <Comparison />
      <Cases />
      <Clients />
    </>
  );
}
