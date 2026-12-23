import { DISCIPLINES, type Discipline } from "@/content/talent";

interface DisciplinePillsProps {
  active: Discipline | null;
  onChoose: (discipline: Discipline | null) => void;
}

export function DisciplinePills({ active, onChoose }: DisciplinePillsProps) {
  return (
    <div className="talent-pills" role="group" aria-label="Filter specialists">
      {DISCIPLINES.map(({ id, label }) => (
        <button key={label} type="button" aria-pressed={id === active} onClick={() => onChoose(id)}>
          {label}
        </button>
      ))}
    </div>
  );
}
