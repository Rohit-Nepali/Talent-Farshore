import { LINKS } from "./links";

export interface Problem {
  label: string;
  quote: string;
  title: string;
  text: string;
  art: { src: string; alt: string };
  href: string;
}

export const PROBLEMS: Problem[] = [
  {
    label: "Talent recruitment",
    quote: "Our React role has been open for months.",
    title: "A shortlist of vetted engineers. You interview and choose.",
    text: "We send you specialists who have passed technical and English screening. You run the interviews and make the final call.",
    art: { src: "/assets/problems/shortlist.svg", alt: "Five candidate profiles, with the middle one marked as screened." },
    href: LINKS.bookSpecialist,
  },
  {
    label: "Staff augmentation",
    quote: "We need more hands, not more payroll and HR admin.",
    title: "We handle contracts, payroll and HR. You get one monthly invoice in AUD.",
    text: "Your engineer works in your tools and follows your workflow. We take care of local employment, tax, leave and statutory benefits in Nepal.",
    art: { src: "/assets/problems/augmentation.svg", alt: "A team of four on a sprint board, joined by two new engineers." },
    href: LINKS.contactAugmentation,
  },
  {
    label: "Product development",
    quote: "We need an AI feature built, not another hire.",
    title: "Scoped, built and tested against your requirements before handover.",
    text: "Software, API integrations and AI/ML features delivered by milestone or sprint, with code in your repositories from day one.",
    art: { src: "/assets/problems/product.svg", alt: "A product screen half built and half in blueprint, with milestones below." },
    href: LINKS.contactProduct,
  },
  {
    label: "Included with every hire",
    quote: "What if they leave?",
    title: "We find a replacement and help with the handover.",
    text: "Farshore takes responsibility for finding the next person and for passing on what the last one knew.",
    art: { src: "/assets/problems/continuity.svg", alt: "Knowledge passed from a departing engineer to their replacement." },
    href: LINKS.book,
  },
];
