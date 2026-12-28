import { FormError } from "@/components/form/FormError";
import { SendButton } from "@/components/form/SendButton";
import type { MailEntry } from "@/hooks/useMailForm";
import { ChosenTime } from "./ChosenTime";
import type { CallTime } from "./types";

interface BookingReviewProps {
  time: CallTime;
  timeZone: string;
  details: MailEntry[];
  sending: boolean;
  error: string | null;
  onSend: () => void;
}

export function BookingReview({ time, timeZone, details, sending, error, onSend }: BookingReviewProps) {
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
      {error && <FormError message={error} />}
      <div className="booking-actions">
        <SendButton type="button" label="Request my free call" sending={sending} onClick={onSend} />
      </div>
    </>
  );
}
