"use client";

import { useRef } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { LINKS } from "@/content/links";
import { TeamTable } from "./TeamTable";

/**
 * Specialists' portraits above a shared table that assembles from scattered
 * particles as the pinned band (styles/company.css) scrolls by. The section
 * ref is the morph's scroll runway; see hooks/useTeamParticles.
 */
export function TeamBand() {
  const ref = useRef<HTMLElement>(null);
  return (
    <section ref={ref} id="team" className="team-band">
      <div className="team-stick">
        <div className="wrap">
          <Reveal as="h2">Great teams are <span className="text-accent">built together</span></Reveal>
          <p className="section-intro team-intro">These are some of the people in Nepal you could be working with.</p>
          <TeamTable sectionRef={ref} />
          <p className="team-action">
            <ButtonLink href={LINKS.talent}>Meet the specialists →</ButtonLink>
            <ButtonLink href={LINKS.openRoles} variant="outline">Join our team</ButtonLink>
          </p>
        </div>
      </div>
    </section>
  );
}
