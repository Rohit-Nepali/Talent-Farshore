import { WORK_STEPS } from "@/content/work";

export function WorkSteps({ active }: { active: number }) {
  return (
    <div>
      <h2 id="work-heading">From shortlist to <span className="text-accent">handover</span></h2>
      {WORK_STEPS.map(({ title, text }, index) => (
        <div key={title} className={`work-step ${index === active ? "is-active" : ""}`}>
          <b>{title}</b>
          <br />
          {text}
        </div>
      ))}
    </div>
  );
}
