export const CALL_OUTCOMES = [
  "Realistic salary benchmarks",
  "A hiring timeline you can plan around",
  "Sample profiles matched to your stack",
];
export const TEAM_SIZES = ["1–10 staff", "11–50 staff", "51–200 staff", "200+ staff"];
export const START_TIMES = ["As soon as possible", "Within 1–2 months", "Just exploring options"];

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

export const FLEXIBLE_TIME = "No preference, please email me some times";
