import type { Metadata } from "next";
import { SharedHours } from "@/components/hours/SharedHours";
import { OpenRoles } from "@/components/talent/OpenRoles";
import { TalentDirectory } from "@/components/talent/TalentDirectory";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { LINKS } from "@/content/links";

export const metadata: Metadata = {
  title: "Talent",
  description: "Profiles of tech specialists in Nepal across software, data and AI, product design and quality assurance.",
};

export default function TalentPage() {
  return (
    <>
      <PageHero
        eyebrow="Talent"
        title={<>Meet the <span className="text-accent">specialists in Nepal</span>.</>}
        text="Narrow by discipline, experience or skill, then open a profile. Tell us which skills your team needs and we’ll shortlist people who match."
        accent="var(--mint)"
      >
        <ButtonLink href={LINKS.book}>Book a free 20-min hiring call →</ButtonLink>
        <ButtonLink href={LINKS.talentPool} variant="ghost">Join the talent pool</ButtonLink>
      </PageHero>
      <section className="directory-section" aria-label="Specialists">
        <div className="wrap">
          <TalentDirectory />
          <OpenRoles />
        </div>
      </section>
      <SharedHours />
    </>
  );
}
