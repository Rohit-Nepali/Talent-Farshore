"use client";

import Image from "next/image";
import Link from "next/link";
import { bookFor } from "@/content/links";
import type { Specialist } from "@/content/talent";
import { useInView } from "@/hooks/useInView";
import { cssVars } from "@/lib/cssVars";
import { experienceLabel, firstName, requestText } from "@/lib/talent";

const SKILLS_SHOWN = 4;

interface TalentCardProps {
  specialist: Specialist;
  index: number;
  hidden: boolean;
  entered: boolean;
  matchedSkills: string[];
  onOpen: () => void;
}

export function TalentCard({ specialist, index, hidden, entered, matchedSkills, onOpen }: TalentCardProps) {
  const { ref, inView } = useInView<HTMLElement>({ rootMargin: "0px" });
  const { name, role, photo, skills } = specialist;
  // Matches first, so a filtered skill is never behind the "+1".
  const ordered = [...skills].sort(
    (a, b) => Number(matchedSkills.includes(b)) - Number(matchedSkills.includes(a)),
  );
  const extra = skills.length - SKILLS_SHOWN;

  return (
    <article
      ref={ref}
      className={`talent-card ${inView || entered ? "is-in" : ""}`}
      style={cssVars({ "--delay": `${(index % 4) * 0.1}s` })}
      hidden={hidden}
    >
      <div className="talent-photo">
        <Image src={photo} alt={name} width={720} height={900} sizes="(max-width: 560px) 92vw, (max-width: 1000px) 46vw, 280px" />
      </div>
      <h3>{name}</h3>
      <p className="talent-role">{role}</p>
      <p className="talent-years"><span>Experience</span> {experienceLabel(specialist)}</p>
      <ul className="skill-tags" aria-label="Skills">
        {ordered.slice(0, SKILLS_SHOWN).map((skill) => (
          <li key={skill} className={matchedSkills.includes(skill) ? "is-match" : undefined}>{skill}</li>
        ))}
        {extra > 0 && <li className="is-more" aria-label={`${extra} more`}>+{extra}</li>}
      </ul>
      <div className="talent-actions">
        <button
          type="button"
          aria-haspopup="dialog"
          aria-label={`View profile of ${name}`}
          onClick={onOpen}
        >
          View profile
        </button>
        <Link href={bookFor(requestText(specialist))}>Request {firstName(specialist)}</Link>
      </div>
    </article>
  );
}
