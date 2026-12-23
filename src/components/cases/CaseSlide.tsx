import { useRef } from "react";
import type { CaseStudy } from "@/content/cases";
import { CaseImage } from "./CaseImage";

interface CaseSlideProps {
  study: CaseStudy;
  active: boolean;
  onOpen: (study: CaseStudy, origin: Element) => void;
}

export function CaseSlide({ study, active, onOpen }: CaseSlideProps) {
  const ref = useRef<HTMLElement>(null);
  return (
    <article ref={ref} className={`case ${active ? "is-now" : ""}`}>
      <div className="case-text">
        <small>{study.kind}</small>
        <h3>{study.title}</h3>
        <p>{study.text}</p>
        <b>{study.client}</b>
        <button type="button" className="btn" onClick={() => ref.current && onOpen(study, ref.current)}>
          {study.cta}
        </button>
      </div>
      <CaseImage image={study.image} result={study.result} />
    </article>
  );
}
