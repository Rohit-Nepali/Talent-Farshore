import { CheckIcon } from "@/components/icons/CheckIcon";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CONTACT_EMAIL, LINKS } from "@/content/links";
import { ChosenTime } from "./ChosenTime";
import type { CallTime } from "./types";

export function BookingDone({ time, timeZone }: { time: CallTime; timeZone: string }) {
  return (
    <>
      <h3 tabIndex={-1} className="booking-done-title">
        <span className="booking-done-icon" aria-hidden="true">
          <CheckIcon />
        </span>
        We’ve got your request
      </h3>
      <p className="muted">
        We’ll reply to confirm {time === null ? "a time" : "this time"} with a Zoom link.
      </p>
      <ChosenTime time={time} timeZone={timeZone} />
      <div className="booking-done-actions">
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href={LINKS.howItWorks} variant="outline">See how it works</ButtonLink>
      </div>
      <p className="muted">
        Need to change something? Write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </>
  );
}
