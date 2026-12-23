import { DISCIPLINES, SPECIALISTS } from "@/content/talent";
import { inDiscipline } from "@/lib/talent";
import type { FilterProps } from "./types";

export function DisciplineFilter({ filters, onChange }: FilterProps) {
  return (
    <fieldset className="filter-group discipline-filter">
      <legend className="filter-label">Discipline</legend>
      {DISCIPLINES.map(({ id, label }) => (
        <label key={label}>
          <input
            type="radio"
            name="discipline"
            checked={filters.discipline === id}
            onChange={() => onChange({ discipline: id })}
          />
          <span>{label}</span>
          <small>{SPECIALISTS.filter((specialist) => inDiscipline(specialist, id)).length}</small>
        </label>
      ))}
    </fieldset>
  );
}
