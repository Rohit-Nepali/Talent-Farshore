import { disciplineLabel, type TalentFilterState } from "@/lib/talent";
import type { FilterProps } from "./types";

/** Active filters; clicking one removes it. */
export function FilterTokens({ filters, onChange }: FilterProps) {
  const { query, discipline, minYears, skills } = filters;
  const tokens: { label: string; without: Partial<TalentFilterState> }[] = [
    ...(query.trim() ? [{ label: `“${query.trim()}”`, without: { query: "" } }] : []),
    ...(discipline ? [{ label: disciplineLabel(discipline), without: { discipline: null } }] : []),
    ...(minYears ? [{ label: `${minYears}+ years`, without: { minYears: 0 } }] : []),
    ...skills.map((skill) => ({ label: skill, without: { skills: skills.filter((item) => item !== skill) } })),
  ];

  return (
    <div className="filter-tokens">
      {tokens.map(({ label, without }) => (
        <button key={label} type="button" aria-label={`Remove filter ${label}`} onClick={() => onChange(without)}>
          {label} <span aria-hidden="true">×</span>
        </button>
      ))}
    </div>
  );
}
