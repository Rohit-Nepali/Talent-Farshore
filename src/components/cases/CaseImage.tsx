import Image from "next/image";
import type { CaseStudy } from "@/content/cases";

export function CaseImage({ image, result }: Pick<CaseStudy, "image" | "result">) {
  return (
    <div className="case-image">
      <Image src={image.src} alt={image.alt} fill sizes="(max-width: 800px) 96vw, 700px" />
      <strong>
        {result.title}
        <span>{result.text}</span>
      </strong>
    </div>
  );
}
