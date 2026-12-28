import { OfficeStatus } from "@/components/company/OfficeStatus";
import { ClockIcon } from "@/components/icons/ClockIcon";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { OFFICE } from "@/content/company";
import { CONTACT_EMAIL, LINKS } from "@/content/links";

export function ContactSide() {
  return (
    <div className="contact-side">
      <div>
        <h2>Rather talk it through?</h2>
        <p className="muted">Book a free 20-minute hiring call on Zoom.</p>
        <ButtonLink href={LINKS.book}><ClockIcon />Pick a time</ButtonLink>
      </div>
      <div>
        <h2>Email us</h2>
        <p className="muted">For anything else, including partnerships and media.</p>
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </div>
      <div>
        <h2>Where we are</h2>
        <p className="muted">
          North Sydney NSW 2060
          <br />
          {OFFICE.days}, {OFFICE.hours}
          <br />
          <OfficeStatus />
        </p>
      </div>
    </div>
  );
}
