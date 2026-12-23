"use client";

import { useRef, type RefObject } from "react";
import Image from "next/image";
import { SPECIALISTS } from "@/content/talent";
import { useTeamParticles } from "@/hooks/useTeamParticles";
import { cssVars } from "@/lib/cssVars";

/**
 * The shared-table artwork as a scroll-scrubbed particle morph: the canvas
 * assembles the team-table.svg dots over the pinned band's scroll (see
 * useTeamParticles), and the specialists' portraits fade in over it. Until
 * the canvas is ready, the stage shows the SVG itself as a CSS background.
 */
export function TeamTable({
  sectionRef,
}: {
  sectionRef: RefObject<HTMLElement | null>;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useTeamParticles(sectionRef, stageRef, canvasRef);

  return (
    <div ref={stageRef} className="team-table">
      <canvas ref={canvasRef} className="team-table-canvas" aria-hidden="true" />
      <ul>
        {SPECIALISTS.map(({ id, name, photo }, index) => (
          <li key={id} style={cssVars({ "--delay": `${index * -0.8}s` })}>
            <Image src={photo} alt={name} width={720} height={900} sizes="130px" />
          </li>
        ))}
      </ul>
    </div>
  );
}
