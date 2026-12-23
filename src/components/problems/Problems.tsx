import { Reveal } from "@/components/ui/Reveal";
import { ProblemTabs } from "./ProblemTabs";

export function Problems() {
  return (
    <section id="problems">
      <div className="wrap">
        <Reveal as="h2">
          Four hiring problems.
          <br />
          <span className="text-accent">One partner</span> that solves them.
        </Reveal>
        <Reveal>
          <ProblemTabs />
        </Reveal>
      </div>
    </section>
  );
}
