import { EmptyState } from "./EmptyState";

interface NoResultsProps {
  /** What the table lists, such as "bookings". */
  noun: string;
  query: string;
  /** Set when there are more pages the search does not reach. */
  partial?: boolean;
  onClear: () => void;
}

/** There are records, but the search hides them all. */
export function NoResults({ noun, query, partial, onClear }: NoResultsProps) {
  return (
    <EmptyState
      icon="search"
      title={`No ${noun} match ${query.trim() ? `“${query.trim()}”` : "this filter"}`}
      text={partial ? "Only this page was searched. Check the spelling, or look on another page." : "Check the spelling or try a shorter search."}
    >
      <button type="button" className="btn btn-outline" onClick={onClear}>Clear search</button>
    </EmptyState>
  );
}
