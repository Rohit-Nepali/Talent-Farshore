/* eslint-disable @next/next/no-img-element -- local SVG marks served as-is */
import { clients } from "@/components/legacy/lib/data";
import { Reveal, TextReveal } from "@/components/legacy/ui/Reveal";

export function ClientsMarquee() {
  return (
    <section
      id="clients"
      className="bg-white pt-14 pb-12 lg:pt-16 lg:pb-14"
      aria-labelledby="clients-heading"
    >
      <div className="mx-auto max-w-content px-6">
        <TextReveal
          as="h2"
          id="clients-heading"
          className="text-center text-[13px] font-medium text-text-muted"
        >
          <span className="text-reveal-inner">Our clients</span>
        </TextReveal>
      </div>
      <Reveal className="marquee mx-auto mt-8 max-w-frame">
        <div className="marquee-track">
          <ul className="marquee-group" role="list">
            {clients.map((client) => (
              <li key={client.name} className="shrink-0">
                <img
                  src={client.src}
                  alt={client.name}
                  width={180}
                  height={40}
                  loading="lazy"
                  className="h-9 w-auto opacity-70"
                />
              </li>
            ))}
          </ul>
          <ul className="marquee-group" role="list" aria-hidden="true">
            {clients.map((client) => (
              <li key={client.name} className="shrink-0">
                <img
                  src={client.src}
                  alt=""
                  width={180}
                  height={40}
                  loading="lazy"
                  className="h-9 w-auto opacity-70"
                />
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
