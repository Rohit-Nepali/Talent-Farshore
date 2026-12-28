import type { CallTime } from "@/components/booking/types";
import { START_TIMES, TEAM_SIZES } from "@/content/booking";
import type { MailEntry } from "@/hooks/useMailForm";

/** The API's name for a chosen label. */
const keyOf = (labels: Record<string, string>, label: string) => Object.keys(labels).find((key) => labels[key] === label);

/** Turns the booking form's answers into the body of POST /bookings. */
export function bookingBody(entries: MailEntry[], time: CallTime, timeZone: string) {
  const answers = Object.fromEntries(entries);
  return {
    name: answers["Your name"],
    email: answers["Work email"],
    company: answers["Company"],
    teamSize: keyOf(TEAM_SIZES, answers["Team size"]),
    need: answers["Role, skills or project"],
    startPref: keyOf(START_TIMES, answers["Preferred start"]),
    slotStart: time,
    timeZone,
  };
}

/** The contact form goes to POST /bookings too, as a request without a call time. */
export function contactBody(entries: MailEntry[]) {
  const body = bookingBody(entries, null, Intl.DateTimeFormat().resolvedOptions().timeZone);
  return { ...body, need: `${Object.fromEntries(entries)["What can we help with?"]}: ${body.need}` };
}

/** Turns the specialist form's answers into the body of POST /applications. */
export function applicationBody(entries: MailEntry[]) {
  const answers = Object.fromEntries(entries);
  return {
    name: answers["Full name"],
    email: answers["Email address"],
    role: answers["Role"],
    profileUrl: answers["GitHub or LinkedIn URL"],
  };
}
