import { ButtonLink } from "@/components/ui/ButtonLink";
import { bookFor } from "@/content/links";
import { NO_FILTERS, shortlistText } from "@/lib/talent";

export function ShortlistPrompt() {
  return (
    <div className="shortlist-prompt">
      <div>
        <h3>Need a different stack?</h3>
        <p className="muted">Tell us the role and we’ll shortlist people who match.</p>
      </div>
      <ButtonLink href={bookFor(shortlistText(NO_FILTERS))} variant="outline">Request a shortlist</ButtonLink>
    </div>
  );
}
