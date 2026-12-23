import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { Problem } from "@/content/problems";

export function ProblemPanel({ problem, index, active }: { problem: Problem; index: number; active: boolean }) {
  return (
    <div
      role="tabpanel"
      id={`problem-panel-${index}`}
      aria-labelledby={`problem-tab-${index}`}
      className={`problem-panel ${active ? "is-active" : ""}`}
    >
      <p className="problem-quote">“{problem.quote}”</p>
      <Image src={problem.art.src} alt={problem.art.alt} width={440} height={176} />
      <h3>{problem.title}</h3>
      <p>{problem.text}</p>
      <ButtonLink href={problem.href}>Talk to us</ButtonLink>
    </div>
  );
}
