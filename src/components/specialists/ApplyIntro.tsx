import { SPECIALIST_BENEFITS } from "@/content/specialists";

export function ApplyIntro() {
  return (
    <div>
      <h2>What <span className="text-accent">you get</span></h2>
      <p className="muted">
        Work full-time with Australian SaaS and product teams from Kathmandu, employed locally by Farshore.
      </p>
      <ul className="check-list">
        {SPECIALIST_BENEFITS.map((benefit) => (
          <li key={benefit}>{benefit}</li>
        ))}
      </ul>
    </div>
  );
}
