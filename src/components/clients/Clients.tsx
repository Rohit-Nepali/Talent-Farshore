import { Reveal } from "@/components/ui/Reveal";
import { ClientLogos } from "./ClientLogos";

export function Clients() {
  return (
    <section className="clients" aria-labelledby="clients-heading">
      <Reveal as="h2" id="clients-heading">
        Our clients
      </Reveal>
      <div className="marquee wrap">
        <div className="marquee-track">
          <ClientLogos />
          {/* Second copy makes the loop seamless. */}
          <ClientLogos duplicate />
        </div>
      </div>
    </section>
  );
}
