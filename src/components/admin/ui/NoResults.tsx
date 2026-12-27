import { Button } from "./Button";
import { EmptyState } from "./EmptyState";

/** There are records, but the search hides them all. */
export function NoResults({ noun, query, onClear }: { noun: string; query: string; onClear: () => void }) {
  return (
    <EmptyState icon="search" title={`No ${noun} match “${query.trim()}”`} text="Check the spelling or try a shorter search.">
      <Button variant="secondary" icon="reset" label="Clear search" onClick={onClear} />
    </EmptyState>
  );
}
