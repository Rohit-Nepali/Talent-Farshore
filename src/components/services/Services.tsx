import { Reveal } from "@/components/ui/Reveal";
import { ServiceStack } from "./ServiceStack";

/** `standalone`: used without the talent veil, so no scroll gap is left after the last card. */
export function Services({ standalone = false }: { standalone?: boolean }) {
  return (
    <section
      id="services"
      className={standalone ? "services-standalone" : undefined}
    >
      <div className="wrap">
        <Reveal as="h2">
          Let’s talk about your
          <br />
          next <span className="text-accent">hire or project</span>.
        </Reveal>
        <ServiceStack />
      </div>
    </section>
  );
}
