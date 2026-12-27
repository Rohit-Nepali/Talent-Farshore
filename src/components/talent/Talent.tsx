import { ButtonLink } from "@/components/ui/ButtonLink";
import { LINKS } from "@/content/links";
import { OpenRoles } from "./OpenRoles";
import { TalentPreview } from "./TalentPreview";

export function Talent() {
  return (
    <section id="talent">
      <div className="wrap">
        <h2>Meet the <span className="text-accent">specialists in Nepal</span></h2>
        <p className="section-intro">
          Explore profiles across software, data and AI, product design and quality assurance. Tell us
          which skills your team needs and we’ll shortlist people who match.
        </p>
        <TalentPreview />
        <OpenRoles />
        <p className="talent-more">
          <ButtonLink href={`${LINKS.openRoles}?role=Another+role#apply`}>Join the talent pool →</ButtonLink>
        </p>
      </div>
    </section>
  );
}
