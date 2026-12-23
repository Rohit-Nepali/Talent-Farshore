"use client";

import { useRef } from "react";
import { SERVICE_PHOTOS, SERVICES } from "@/content/services";
import { useServiceStack } from "@/hooks/useServiceStack";
// import { useTeamPhotos } from "@/hooks/useTeamPhotos";
import { ServiceCard } from "./ServiceCard";
// import { TeamPhotoInput } from "./TeamPhotoInput";

export function ServiceStack() {
  const ref = useRef<HTMLDivElement>(null);
  // Swap SERVICE_PHOTOS below for `photos` to switch the photo preview back on.
  // const { photos, choose } = useTeamPhotos();
  useServiceStack(ref);

  return (
    <>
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
      {/* <TeamPhotoInput onChoose={choose} /> */}
    </>
  );
}
