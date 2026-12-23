import { FLEXIBLE_TIME } from "@/content/booking";
import { openMail, type MailEntry } from "@/hooks/useMailForm";
import { slotSummary } from "@/lib/bookingSlots";
import { ChosenTime } from "./ChosenTime";
import type { CallTime } from "./types";

interface BookingReviewProps {
  time: CallTime;
  timeZone: string;
  details: MailEntry[];
  /** Returns false when the time can no longer be booked. */
  onSend: () => boolean;
}

export function BookingReview({ time, timeZone, details, onSend }: BookingReviewProps) {
  const send = () => {
    if (!onSend()) return;
    const preferred = time === null ? FLEXIBLE_TIME : slotSummary(time, timeZone);
    openMail("Free 20-min hiring call", [["Preferred time", preferred], ...details]);
  };
  return (
    <>
      <h3 tabIndex={-1}>Check your request</h3>
      <ChosenTime time={time} timeZone={timeZone} />
      <dl className="booking-review">
        {details.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p className="muted">This opens an email to us with your details filled in.</p>
      <div className="booking-actions">
        <button type="button" className="btn" onClick={send}>Request my free call</button>
      </div>
    </>
  );
}
