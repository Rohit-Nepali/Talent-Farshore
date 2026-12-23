import { BookingFlow } from "./BookingFlow";
import { BookingIntro } from "./BookingIntro";

export function Booking() {
  return (
    <section id="booking">
      <div className="wrap form-layout">
        <BookingIntro />
        <BookingFlow />
      </div>
    </section>
  );
}
