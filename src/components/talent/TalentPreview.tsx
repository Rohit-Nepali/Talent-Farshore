"use client";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { LINKS } from "@/content/links";
import { SPECIALISTS } from "@/content/talent";
import { useTalentFilters } from "@/hooks/useTalentFilters";
import { inDiscipline } from "@/lib/talent";
import { DisciplinePills } from "./DisciplinePills";
import { TalentGrid } from "./TalentGrid";

/** Homepage version of the directory: discipline pills only. */
export function TalentPreview() {
  const { gridRef, filters, touched, update } = useTalentFilters();
  const shown = SPECIALISTS.filter((specialist) => inDiscipline(specialist, filters.discipline));

  return (
    <>
      <DisciplinePills active={filters.discipline} onChoose={(discipline) => update({ discipline })} />
      <TalentGrid ref={gridRef} shown={shown} entered={touched} />
      <p className="talent-more">
        <ButtonLink href={LINKS.talent} variant="outline">Search all specialists →</ButtonLink>
      </p>
    </>
  );
}
