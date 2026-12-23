"use client";

import { useRef } from "react";
import { useVeil } from "@/hooks/useVeil";

/** Full-screen transition from the last service card into the talent section. */
export function TalentVeil() {
  const gateRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLParagraphElement>(null);
  useVeil(gateRef, veilRef, titleRef);

  return (
    <>
      <div ref={gateRef} className="veil-gate" />
      <div ref={veilRef} className="veil" aria-hidden="true">
        <p ref={titleRef}>
          Meet the
          <br />
          <span className="text-accent">specialists in Nepal</span>
        </p>
      </div>
    </>
  );
}
