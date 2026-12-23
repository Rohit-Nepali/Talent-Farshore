export const COMPANY_NAME = "Farshore Talent Pty Ltd";

/** Sydney office. `opens` and `closes` are minutes since midnight and drive the open/closed status. */
export const OFFICE = {
  timeZone: "Australia/Sydney",
  days: "Mon–Fri",
  hours: "9:00am–5:30pm",
  opens: 540,
  closes: 1050,
  mapUrl: "https://www.google.com/maps/search/?api=1&query=North%20Sydney%20NSW%202060",
} as const;

export const STORY = [
  "Our founders saw the same problem from two sides. Small businesses in Australia needed engineers who could stay with a product as it grew. Engineers in Nepal wanted to hear from customers and help decide what to build next.",
  "We started Farshore to bring them together. You meet the people who would work on your product and decide for yourself who to hire. We help you plan time to work together each day and take care of onboarding, payroll and ongoing support.",
];

export type PromiseScene = "introduction" | "agreement" | "team";

export const PROMISES: { scene: PromiseScene; title: string; text: string }[] = [
  { scene: "introduction", title: "The right introduction", text: "Tell us who you need. We’ll introduce you to people in Nepal who’ve done similar work." },
  { scene: "agreement", title: "Everything in writing", text: "Before work starts, we put pay, hours and duties in writing. After that, we check in with you and your new hire." },
  { scene: "team", title: "A team when you need one", text: "You decide what to build and how much to spend. We bring the team together and manage the work." },
];
