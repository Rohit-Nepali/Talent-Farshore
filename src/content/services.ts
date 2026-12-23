import { LINKS } from "./links";

export type ServiceId = "recruitment" | "augmentation" | "development";

export const WAYS: { id: ServiceId; title: string; text: string; color: string }[] = [
  { id: "recruitment", title: "Talent recruitment", text: "Find and hire your own specialist.", color: "var(--mint)" },
  { id: "augmentation", title: "Staff augmentation", text: "Fill a skills gap in your team.", color: "var(--violet)" },
  { id: "development", title: "Product development", text: "Get apps, AI and ERP software built.", color: "var(--navy)" },
];

export interface Service {
  id: ServiceId;
  title: string;
  text: string;
  points: string[];
  cta: string;
  href: string;
  pills: string[];
}

/** Portraits in the recruitment and augmentation art. The last one is the candidate who gets picked. */
export const SERVICE_PHOTOS = [1, 2, 3, 4, 5, 6].map((n) => `/assets/photos/services/person-${n}.jpg`);

export const SERVICES: Service[] = [
  {
    id: "recruitment",
    title: "Talent recruitment",
    text: "Hire a tech specialist in Nepal for less than a comparable Australian hire. You choose who joins your team.",
    points: ["Share your hiring brief", "Interview your shortlist", "Onboard your specialist"],
    cta: "Book a hiring call",
    href: LINKS.bookSpecialist,
    pills: ["Talent sourcing & vetting", "Skills screening", "Shortlist interviews"],
  },
  {
    id: "augmentation",
    title: "Staff augmentation",
    text: "Fill a skills gap without adding payroll and HR work. Your specialist works in your tools and follows your workflow.",
    points: ["Contracts and onboarding", "End-to-end payroll and billing", "Ongoing HR support"],
    cta: "Bring in a specialist",
    href: LINKS.contactAugmentation,
    pills: ["Contracts & onboarding", "Payroll & billing", "Ongoing talent management"],
  },
  {
    id: "development",
    title: "Product development",
    text: "Applications, product features, integrations and AI/ML capabilities for your business.",
    points: ["Software products", "Integrations", "AI/ML features"],
    cta: "Build a product",
    href: LINKS.contactProduct,
    pills: ["Web & mobile app development", "AI & automation", "ERP software"],
  },
];
