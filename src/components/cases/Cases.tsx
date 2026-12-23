import { CaseCarousel } from "./CaseCarousel";
import { CasesActions } from "./CasesActions";

export function Cases() {
  return (
    <section id="cases" className="cases">
      <div className="wrap">
        <h2>Case studies &amp; <span className="text-accent">project delivery</span></h2>
        <p className="section-intro">
          We help Australian teams build reliable software. We agree on scope and budget up front and
          test against your requirements before handover.
        </p>
        <CaseCarousel />
        <CasesActions />
      </div>
    </section>
  );
}
