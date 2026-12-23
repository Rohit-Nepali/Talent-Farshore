"use client";

import { SPECIALISTS } from "@/content/talent";
import { useTalentFilters } from "@/hooks/useTalentFilters";
import { matchesFilters, NO_FILTERS } from "@/lib/talent";
import { FilterPanel } from "./filters/FilterPanel";
import { FilterTokens } from "./filters/FilterTokens";
import { ShortlistPrompt } from "./ShortlistPrompt";
import { TalentEmpty } from "./TalentEmpty";
import { TalentGrid } from "./TalentGrid";

/** Searchable directory: filters on the left, results on the right. */
export function TalentDirectory() {
  const { gridRef, filters, touched, update } = useTalentFilters();
  const shown = SPECIALISTS.filter((specialist) => matchesFilters(specialist, filters));
  const clear = () => update(NO_FILTERS);

  return (
    <div className="directory">
      <FilterPanel filters={filters} onChange={update} onClear={clear} />
      <div className="results">
        <div className="results-bar">
          <h2 aria-live="polite">
            <b>{shown.length}</b> {shown.length === 1 ? "specialist" : "specialists"}
          </h2>
          <FilterTokens filters={filters} onChange={update} />
        </div>
        <div className="results-body">
          <TalentGrid ref={gridRef} shown={shown} entered={touched} matchedSkills={filters.skills} />
          {shown.length === 0 && <TalentEmpty filters={filters} onClear={clear} />}
        </div>
        <ShortlistPrompt />
      </div>
    </div>
  );
}
