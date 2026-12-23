import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import type { FooterLink } from "@/content/footer";

interface FooterColumnProps { title: string; links: FooterLink[]; delay: number }

export function FooterColumn({ title, links, delay }: FooterColumnProps) {
  return (
    <Reveal delay={delay}>
      <p className="footer-title">{title}</p>
      <ul>
        {links.map(({ label, href }) => (
          <li key={label}>
            <Link href={href}>{label}</Link>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
