import { EXPERIENCE_LEVELS } from "@/content/talent";
import { cssVars } from "@/lib/cssVars";
import type { FilterProps } from "./types";

export function ExperienceFilter({ filters, onChange }: FilterProps) {
  const active = EXPERIENCE_LEVELS.findIndex(({ years }) => years === filters.minYears);
  return (
    <fieldset className="filter-group">
      <legend className="filter-label">Experience</legend>
      <div className="experience-filter" style={cssVars({ "--active": active })}>
        {EXPERIENCE_LEVELS.map(({ years, label }) => (
          <label key={years}>
            <input
              type="radio"
              name="experience"
              checked={filters.minYears === years}
              onChange={() => onChange({ minYears: years })}
            />
            <span>{label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
