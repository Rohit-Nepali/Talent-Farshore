import { Reveal } from "@/components/ui/Reveal";
import { STORY } from "@/content/company";

/**
 * Editorial statement: the site h2 headline against the founders' story in
 * supporting copy. Typography and whitespace only — no imagery. Headline
 * and body text inherit the site's standard h2/body styles (base.css).
 */
export function OurStory() {
  return (
    <section id="story" className="story">
      <div className="wrap story-grid">
        <Reveal className="story-head">
          <h2 className="story-title">
            <span className="story-line">Built for what happens</span>{" "}
            <span className="story-line text-accent">after the hire</span>
          </h2>
        </Reveal>
        <Reveal className="story-copy" delay={0.18}>
          {STORY.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </Reveal>
      </div>
    </section>
  );
}
