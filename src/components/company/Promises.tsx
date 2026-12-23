import type { ComponentType } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { PROMISES, type PromiseScene } from "@/content/company";
import { AgreementArt } from "./art/AgreementArt";
import { IntroductionArt } from "./art/IntroductionArt";
import { TeamArt } from "./art/TeamArt";

const SCENES: Record<PromiseScene, ComponentType> = {
  introduction: IntroductionArt,
  agreement: AgreementArt,
  team: TeamArt,
};

export function Promises() {
  return (
    <section id="promises" className="promises">
      <div className="wrap">
        <Reveal as="h2">What you can <span className="text-accent">count on</span></Reveal>
        <p className="section-intro">
          From finding the right people to delivering your next project, we support you at every step.
        </p>
        <div className="promise-grid">
          {PROMISES.map(({ scene, title, text }, index) => {
            const Scene = SCENES[scene];
            return (
              <Reveal key={scene} as="article" className="promise" delay={index * 0.12}>
                <svg className="promise-scene" viewBox="0 0 430 220" aria-hidden="true"><Scene /></svg>
                <h3>{title}</h3>
                <p>{text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
