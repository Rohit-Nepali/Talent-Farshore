"use client";

import { useRef } from "react";
import { SERVICE_PHOTOS, SERVICES } from "@/content/services";
import { useServiceStack } from "@/hooks/useServiceStack";
import { ServiceCard } from "./ServiceCard";

export function ServiceStack() {
  const ref = useRef<HTMLDivElement>(null);
  useServiceStack(ref);

  return (
    <div ref={ref}>
      {SERVICES.map((service, index) => (
        <ServiceCard
          key={service.id}
          service={service}
          index={index}
          photos={SERVICE_PHOTOS}
          isLast={index === SERVICES.length - 1}
        />
      ))}
    </div>
  );
}
