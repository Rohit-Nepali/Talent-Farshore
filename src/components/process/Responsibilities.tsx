import { Reveal } from "@/components/ui/Reveal";
import { RESPONSIBILITIES } from "@/content/process";

export function Responsibilities() {
  return (
    <section id="who-does-what">
      <div className="wrap">
        <Reveal as="h2">Who does <span className="text-accent">what ?</span></Reveal>
        <p className="section-intro">Clear roles from day one, so everyone knows who to ask.</p>
        <div className="duties">
          {RESPONSIBILITIES.map(({ owner, items }, index) => (
            <Reveal key={owner} delay={index * 0.12}>
              <h3>{owner}</h3>
              <ul className="check-list">
                {items.map(({ title, text }) => (
                  <li key={title}>
                    <p><b>{title}</b><span>{text}</span></p>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
