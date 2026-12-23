import { HIRING_STEPS } from "@/content/hiring";

export function HiringText({ step }: { step: number }) {
  const { title, text, tag } = HIRING_STEPS[step];
  return (
    <div aria-live="polite">
      {/* The key replays the entrance on every step. */}
      <div key={step} className="hiring-text">
        <h3>{title}</h3>
        <p>{text}</p>
        <span className="hiring-tag">{tag}</span>
      </div>
    </div>
  );
}
