import { ButtonLink } from "@/components/ui/ButtonLink";
import { LINKS } from "@/content/links";

export function CasesActions() {
  return (
    <p className="cases-actions">
      <ButtonLink href={LINKS.book}>Book a free 20-min hiring call</ButtonLink>{" "}
      <ButtonLink href={LINKS.contact} variant="outline">Send a project brief</ButtonLink>
    </p>
  );
}
