import { DISCIPLINES, SPECIALISTS, type Discipline, type Specialist } from "@/content/talent";

export interface TalentFilterState {
  query: string;
  discipline: Discipline | null;
  minYears: number;
  skills: string[];
}

export const NO_FILTERS: TalentFilterState = { query: "", discipline: null, minYears: 0, skills: [] };

export const firstName = ({ name }: Specialist) => name.split(" ")[0];

export const experienceLabel = ({ years, orMore }: Specialist) =>
  `${years}${orMore ? "+" : ""} ${years === 1 && !orMore ? "year" : "years"}`;

export const requestText = ({ name, role }: Specialist) => `${name}, ${role}`;

export const inDiscipline = (specialist: Specialist, discipline: Discipline | null) =>
  discipline === null || specialist.disciplines.includes(discipline);

export const disciplineLabel = (discipline: Discipline | null) =>
  DISCIPLINES.find(({ id }) => id === discipline)?.label ?? "";

export function matchesFilters(specialist: Specialist, filters: TalentFilterState): boolean {
  const { name, role, skills, profileSkills = [], years } = specialist;
  const query = filters.query.trim().toLowerCase();
  const searchable = [name, role, ...skills, ...profileSkills].join(" ").toLowerCase();
  return (
    searchable.includes(query) &&
    inDiscipline(specialist, filters.discipline) &&
    years >= filters.minYears &&
    filters.skills.every((skill) => skills.includes(skill))
  );
}

/** Text for the booking form when no listed specialist fits. */
export function shortlistText({ discipline, skills }: TalentFilterState): string {
  const wanted = [...(discipline ? [disciplineLabel(discipline)] : []), ...skills];
  return wanted.length ? `Shortlist: ${wanted.join(", ")}` : "Shortlist for a different stack";
}

/** Every skill in the directory, the most common first. */
export const ALL_SKILLS = (() => {
  const counts = new Map<string, number>();
  for (const skill of SPECIALISTS.flatMap(({ skills }) => skills)) {
    counts.set(skill, (counts.get(skill) ?? 0) + 1);
  }
  return [...counts].sort((a, b) => b[1] - a[1]).map(([skill]) => skill);
})();
