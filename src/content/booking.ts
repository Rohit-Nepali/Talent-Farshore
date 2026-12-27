export const CALL_OUTCOMES = [
  "Realistic salary benchmarks",
  "A hiring timeline you can plan around",
  "Sample profiles matched to your stack",
];

/** Labels by the API's names, in the order the form lists them. */
export const TEAM_SIZES = {
  ONE_TO_TEN: "1–10 staff",
  ELEVEN_TO_FIFTY: "11–50 staff",
  FIFTY_ONE_TO_TWO_HUNDRED: "51–200 staff",
  OVER_TWO_HUNDRED: "200+ staff",
};
export const START_TIMES = {
  ASAP: "As soon as possible",
  ONE_TWO_MONTHS: "Within 1–2 months",
  EXPLORING: "Just exploring options",
};

/** Bookable times, within the hours of OFFICE in company.ts. */
export const CALL = {
  minutes: 20,
  /** Minutes between start times. Must divide 60: it also sets the picker's Minute column. */
  stepMinutes: 5,
  noticeHours: 3,
  horizonDays: 31,
} as const;

/** No calls on these Sydney dates: NSW public holidays. Add new years and office closures here. */
export const CLOSED_DATES = [
  "2026-12-25",
  "2026-12-28",
  "2027-01-01",
  "2027-01-26",
  "2027-03-26",
  "2027-03-29",
  "2027-04-26",
  "2027-06-14",
  "2027-10-04",
  "2027-12-27",
  "2027-12-28",
];
