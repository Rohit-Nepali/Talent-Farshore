"use client";

import { useRef, useState } from "react";
import { NO_FILTERS, type TalentFilterState } from "@/lib/talent";
import { useFlipGrid } from "./useFlipGrid";

/** Talent filter state; every change animates the cards in `gridRef` to their new places. */
export function useTalentFilters() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [filters, setFilters] = useState(NO_FILTERS);
  const [touched, setTouched] = useState(false);
  const capture = useFlipGrid(gridRef, filters);

  const update = (change: Partial<TalentFilterState>) => {
    capture();
    setFilters((current) => ({ ...current, ...change }));
    setTouched(true);
  };
  return { gridRef, filters, touched, update };
}
