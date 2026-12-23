"use client";

import { useState } from "react";
import { ALL_SKILLS } from "@/lib/talent";
import type { FilterProps } from "./types";

const COLLAPSED_COUNT = 10;

export function SkillFilter({ filters, onChange }: FilterProps) {
  const [expanded, setExpanded] = useState(false);
  const { skills } = filters;
  const visible = ALL_SKILLS.filter(
    (skill, index) => expanded || index < COLLAPSED_COUNT || skills.includes(skill),
  );
  const toggle = (skill: string) =>
    onChange({
      skills: skills.includes(skill) ? skills.filter((item) => item !== skill) : [...skills, skill],
    });

  return (
    <fieldset className="filter-group">
      <legend className="filter-label">Skills</legend>
      <div className="skill-filter">
        {visible.map((skill) => (
          <button key={skill} type="button" aria-pressed={skills.includes(skill)} onClick={() => toggle(skill)}>
            {skill}
          </button>
        ))}
      </div>
      <button type="button" className="skill-more" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
        {expanded ? "Show fewer skills" : `Show all ${ALL_SKILLS.length} skills`}
      </button>
    </fieldset>
  );
}
