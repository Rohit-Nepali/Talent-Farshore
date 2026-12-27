import type { CallTime } from "@/components/booking/types";
import { START_TIMES, TEAM_SIZES } from "@/content/booking";
import type { MailEntry } from "@/hooks/useMailForm";

/** The API's names for TEAM_SIZES and START_TIMES, in the same order. */
const TEAM_SIZE_KEYS = ["ONE_TO_TEN", "ELEVEN_TO_FIFTY", "FIFTY_ONE_TO_TWO_HUNDRED", "OVER_TWO_HUNDRED"];
const START_KEYS = ["ASAP", "ONE_TWO_MONTHS", "EXPLORING"];

/** Turns the booking form's answers into the body of POST /bookings. */
export function bookingBody(entries: MailEntry[], time: CallTime, timeZone: string) {
  const answers = Object.fromEntries(entries);
  return {
    name: answers["Your name"],
    email: answers["Work email"],
    company: answers["Company"],
    teamSize: TEAM_SIZE_KEYS[TEAM_SIZES.indexOf(answers["Team size"])],
    need: answers["Role, skills or project"],
    startPref: START_KEYS[START_TIMES.indexOf(answers["Preferred start"])],
    slotStart: time,
    timeZone,
  };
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
