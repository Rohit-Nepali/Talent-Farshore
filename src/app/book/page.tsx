import type { Metadata } from "next";
import { Booking } from "@/components/booking/Booking";
import { Faq } from "@/components/faq/Faq";
import { PageHero } from "@/components/ui/PageHero";
import { pickFaqs } from "@/content/faqs";

export const metadata: Metadata = {
  title: "Book a free call",
  description: "Book a free 20-minute hiring call with Farshore Talent’s Sydney team.",
};

export default function BookPage() {
  return (
    <>
      <PageHero
        eyebrow="Free · no obligation"
        title={<>Book a free <span className="text-accent">20-min hiring call</span>.</>}
        text="We talk through the work, skills, hours and budget. A rough idea is enough."
        accent="var(--mint)"
      />
      <Booking />
      <Faq title={<>Before <span className="text-accent">you book</span></>} items={pickFaqs("cost", "employment", "ownership")} />
    </>
  );
}
