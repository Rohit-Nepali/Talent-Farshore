import { ButtonLink } from "@/components/ui/ButtonLink";
import type { Service } from "@/content/services";
import { cssVars } from "@/lib/cssVars";
import { SERVICE_STACK } from "@/lib/motion";
import { ServiceArt } from "./art/ServiceArt";

interface ServiceCardProps {
  service: Service;
  index: number;
  photos: string[];
  isLast: boolean;
}

export function ServiceCard({ service, index, photos, isLast }: ServiceCardProps) {
  const top = SERVICE_STACK.top + index * SERVICE_STACK.step;
  return (
    <article
      className={`service-card service-${service.id}`}
      style={cssVars({ "--top": `${top}px` })}
      data-veil-source={isLast || undefined}
    >
      <div>
        <h3>{service.title}</h3>
        <p>{service.text}</p>
        <ul>
          {service.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <ButtonLink href={service.href}>{service.cta}</ButtonLink>
      </div>
      <ServiceArt service={service} photos={photos} />
    </article>
  );
}
