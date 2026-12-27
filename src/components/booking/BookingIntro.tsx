import { CALL_OUTCOMES } from "@/content/booking";
import { COMPANY_NAME, OFFICE } from "@/content/company";

export function BookingIntro() {
  return (
    <div className="booking-intro">
      <h2>Pick a time, <span className="text-accent">tell us who you need</span></h2>
      <p className="muted">
        Talk directly with our Sydney team about the role you’re hiring for. You’ll leave with:
      </p>
      <ul className="check-list">
        {CALL_OUTCOMES.map((outcome) => (
          <li key={outcome}>{outcome}</li>
        ))}
      </ul>
      <p>
        <b>{COMPANY_NAME}</b>
        <br />
        North Sydney NSW 2060
        <br />
        {OFFICE.days}, {OFFICE.hours} Sydney time
      </p>
    </div>
  );
}
