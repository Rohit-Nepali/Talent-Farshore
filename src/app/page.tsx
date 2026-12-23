import { Cases } from "@/components/cases/Cases";
import { Clients } from "@/components/clients/Clients";
import { Comparison } from "@/components/comparison/Comparison";
import { Faq } from "@/components/faq/Faq";
import { Hero } from "@/components/hero/Hero";
import { HiringProcess } from "@/components/hiring/HiringProcess";
import { SharedHours } from "@/components/hours/SharedHours";
import { Services } from "@/components/services/Services";
import { Talent } from "@/components/talent/Talent";
import { TalentVeil } from "@/components/talent/TalentVeil";
import { WorkStory } from "@/components/work/WorkStory";
import { pickFaqs } from "@/content/faqs";

export default function Home() {
  return (
    <>
      <Hero />
      <Clients />
      <Services />
      <TalentVeil />
      <Talent />
      <WorkStory />
      <HiringProcess />
      <SharedHours />
      <Comparison />
      <Cases />
      <Faq items={pickFaqs("employment", "cost", "hours", "choice", "leaving", "ownership")} allLink />
    </>
  );
}
