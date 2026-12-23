import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { FAQS } from "@/content/faqs";
import { LINKS } from "@/content/links";
import { FaqItem } from "./FaqItem";

interface FaqProps {
  title?: ReactNode;
  items?: typeof FAQS;
  /** Link to the full FAQ page, for sections that show only some questions. */
  allLink?: boolean;
}

const DEFAULT_TITLE = (
  <>
    Questions <span className="text-accent">Australian teams</span> ask us
  </>
);

export function Faq({ title = DEFAULT_TITLE, items = FAQS, allLink }: FaqProps) {
  return (
    <section id="faq" className="faq">
      <div className="wrap">
        <Reveal as="h2">{title}</Reveal>
        {items.map(({ id, ...faq }) => (
          <FaqItem key={id} {...faq} />
        ))}
        {allLink && (
          <p className="faq-all">
            <ButtonLink href={LINKS.faq} variant="outline">See all questions →</ButtonLink>
          </p>
        )}
      </div>
    </section>
  );
}
