"use client";

import { useState } from "react";
import { SearchIcon } from "@/components/icons/SearchIcon";
import { DisciplineFilter } from "./DisciplineFilter";
import { ExperienceFilter } from "./ExperienceFilter";
import { SkillFilter } from "./SkillFilter";
import type { FilterProps } from "./types";

export function FilterPanel({ filters, onChange, onClear }: FilterProps & { onClear: () => void }) {
  /** Small screens only; the panel is always open on large ones. */
  const [open, setOpen] = useState(false);
  const { query, discipline, minYears, skills } = filters;
  const count = Number(query.trim() !== "") + Number(discipline !== null) + Number(minYears > 0) + skills.length;
  const badge = count > 0 && <span className="filter-count">{count}</span>;

  return (
    <aside className={`filter-panel ${open ? "is-open" : ""}`} aria-label="Filter specialists">
      <div className="filter-head">
        <h2>Filters {badge}</h2>
        <button
          type="button"
          className="filter-toggle"
          aria-expanded={open}
          aria-controls="filter-body"
          onClick={() => setOpen(!open)}
        >
          Filters {badge}
        </button>
        <button type="button" className="filter-clear" disabled={count === 0} onClick={onClear}>Clear all</button>
      </div>
      <div id="filter-body" className="filter-body">
        <div>
          <label className="filter-group filter-search">
            <span className="filter-label">Search</span>
            <SearchIcon />
            <input
              type="search"
              autoComplete="off"
              placeholder="Name, role or skill"
              value={query}
              onChange={(event) => onChange({ query: event.target.value })}
            />
          </label>
          <DisciplineFilter filters={filters} onChange={onChange} />
          <ExperienceFilter filters={filters} onChange={onChange} />
          <SkillFilter filters={filters} onChange={onChange} />
        </div>
      </div>
    </aside>
  );
}
