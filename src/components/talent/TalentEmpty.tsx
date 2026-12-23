import { ButtonLink } from "@/components/ui/ButtonLink";
import { bookFor } from "@/content/links";
import { shortlistText, type TalentFilterState } from "@/lib/talent";

export function TalentEmpty({ filters, onClear }: { filters: TalentFilterState; onClear: () => void }) {
  return (
    <div className="talent-empty">
      <h3>No profiles match those filters.</h3>
      <p className="muted">Clear a filter, or send us the brief and we’ll shortlist for it.</p>
      <div>
        <button type="button" className="btn btn-outline" onClick={onClear}>Clear filters</button>
        <ButtonLink href={bookFor(shortlistText(filters))}>Request this shortlist</ButtonLink>
      </div>
    </div>
  );
}
