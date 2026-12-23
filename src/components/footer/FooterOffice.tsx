import { Reveal } from "@/components/ui/Reveal";
import { OFFICE } from "@/content/company";
import { CONTACT_EMAIL } from "@/content/links";

export function FooterOffice() {
  return (
    <Reveal delay={0.36}>
      <p className="footer-title">Sydney office</p>
      <p>
        North Sydney NSW 2060
        <br />
        {OFFICE.days}, {OFFICE.hours} AEST
      </p>
      <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
    </Reveal>
  );
}
