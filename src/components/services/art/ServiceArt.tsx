import type { Service } from "@/content/services";
import { AugmentationArt } from "./AugmentationArt";
import { DevelopmentArt } from "./DevelopmentArt";
import { RecruitmentArt } from "./RecruitmentArt";
import { ServicePill } from "./ServicePill";

const ART = {
  recruitment: RecruitmentArt,
  augmentation: AugmentationArt,
  development: DevelopmentArt,
};

/** Static sources: public/assets/illustrations/services/ */
export function ServiceArt({ service, photos }: { service: Service; photos: string[] }) {
  const Art = ART[service.id];
  return (
    <svg viewBox="0 0 320 300" aria-hidden="true">
      <Art photos={photos} />
      {service.pills.map((text, index) => (
        <ServicePill key={text} text={text} index={index} still={service.id === "development"} />
      ))}
    </svg>
  );
}
