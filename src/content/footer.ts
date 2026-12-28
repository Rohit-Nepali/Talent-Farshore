import { LINKS } from "./links";
import { SERVICES } from "./services";

export interface FooterLink { label: string; href: string }

export const FOOTER_COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Services",
    links: SERVICES.map(({ title }) => ({ label: title, href: "/services" })),
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: LINKS.company },
      { label: "Find talent", href: LINKS.talent },
      { label: "How it works", href: LINKS.howItWorks },
      { label: "Why Farshore", href: LINKS.why },
      { label: "Case studies", href: `${LINKS.why}#cases` },
      { label: "FAQ", href: LINKS.faq },
      { label: "Contact", href: LINKS.contact },
      { label: "For specialists", href: LINKS.openRoles },
    ],
  },
];
