import { EmptyState } from "./EmptyState";

/** Shown when filters hide everything. `more` means older records haven't been looked through yet. */
export function NoMatches({ noun, more }: { noun: string; more: boolean }) {
  return more ? (
    <EmptyState icon="search" title={`No matching ${noun} so far`} text="The most recent records were searched. Choose “Next page” to keep looking." />
  ) : (
    <EmptyState icon="search" title={`No ${noun} match these filters`} text="Try a shorter search or a wider range of dates." />
  );
}
