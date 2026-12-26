import { PublicChrome } from "@/components/layout/PublicChrome";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";

export default function NotFound() {
  return (
    <PublicChrome>
      <PageHero
        eyebrow="404"
        title={<>We can’t find <span className="text-accent">that page</span>.</>}
        text="It may have moved, or the link may be wrong."
        accent="var(--cyan)"
      >
        <ButtonLink href="/">Go to the homepage</ButtonLink>
      </PageHero>
    </PublicChrome>
  );
}
