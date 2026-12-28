export const LINKS = {
  book: "/book",
  talent: "/talent",
  howItWorks: "/how-it-works",
  company: "/company",
  why: "/why-farshore",
  faq: "/faq",
  bookSpecialist: "/book?need=Hire+a+specialist",
  contact: "/contact",
  contactAugmentation: "/book?need=Staff+augmentation",
  contactProduct: "/book?need=Build+a+product",
  openRoles: "/for-specialists",
  talentPool: "/for-specialists?role=Another+role#apply",
} as const;

/** Booking page with "Role, skills or project" filled in. */
export const bookFor = (need: string) =>
  `${LINKS.book}?need=${encodeURIComponent(need)}`;

export const CONTACT_EMAIL = "hello@farshoretalent.com";

export const NAV = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Find Talent", href: "/talent" },
  { label: "How it works", href: LINKS.howItWorks },
  { label: "Company", href: LINKS.company },
  { label: "Contact", href: LINKS.contact },
] as const;
