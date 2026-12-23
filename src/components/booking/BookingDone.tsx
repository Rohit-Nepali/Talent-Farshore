import { CONTACT_EMAIL } from "@/content/links";
import { googleCalendarLink } from "@/lib/bookingSlots";
import { ChosenTime } from "./ChosenTime";
import type { CallTime } from "./types";

/** There is no backend: the request only reaches us once the visitor sends the email. */
export function BookingDone({ time, timeZone, onEdit }: { time: CallTime; timeZone: string; onEdit: () => void }) {
  return (
    <>
      <h3 tabIndex={-1}>One last step: press send</h3>
      <p className="muted">
        Your email app should now be open with your request filled in. Once you send it, we’ll reply to
        confirm {time === null ? "a time" : "this time"} with a Zoom link.
      </p>
      <ChosenTime time={time} timeZone={timeZone} />
      <p className="muted">
        Nothing opened? Write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
      <div className="booking-actions">
        {time !== null && (
          <a className="btn" href={googleCalendarLink(time)} target="_blank" rel="noopener">
            Hold the time in Google Calendar
          </a>
        )}
        <button type="button" className="btn btn-outline" onClick={onEdit}>Edit my request</button>
      </div>
    </>
  );
}
