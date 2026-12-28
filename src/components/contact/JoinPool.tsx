import { OpenRoles } from "@/components/talent/OpenRoles";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { JOIN_STEPS } from "@/content/contact";
import { LINKS } from "@/content/links";

export function JoinPool() {
  return (
    <section id="talent-pool" className="join-pool">
      <div className="wrap">
        <h2>Looking for work?<br /><span className="text-accent">Join our talent pool</span></h2>
        <p className="section-intro">
          If you’re a specialist in Nepal, work full-time with one Australian team. We employ you locally and
          support you from your first interview onwards.
        </p>
        <ol className="join-steps">
          {JOIN_STEPS.map(({ title, text }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p className="muted">{text}</p>
            </li>
          ))}
        </ol>
        <OpenRoles />
        <p className="talent-more">
          <ButtonLink href={LINKS.talentPool}>Join the talent pool →</ButtonLink>
        </p>
      </div>
    </section>
  );
}
