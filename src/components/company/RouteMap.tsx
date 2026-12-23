"use client";

import Image from "next/image";
import { useRef } from "react";
import { useIsVisible } from "@/hooks/useIsVisible";

/** On the 960 × 880 grid of geo-map.svg, from Sydney to Kathmandu. */
const ROUTE = "M892 779Q800 240 233 163";

/** Sydney asks, the message travels to Kathmandu, and the result comes back. Decorative. */
export function RouteMap() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useIsVisible(ref, 0.3);
  return (
    <div ref={ref} className={`route-map ${visible ? "is-live" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 960 880">
        <path className="route-dots" d={ROUTE} pathLength="1" />
        <path className="route-comet" d={ROUTE} pathLength="1" />
        <circle className="route-pin" cx="892" cy="779" r="10" />
        <circle className="route-pin" cx="233" cy="163" r="10" />
      </svg>
      <div className="route-chat is-kathmandu">
        <Image src="/assets/talent/sandesh.webp" alt="" width={720} height={900} sizes="32px" />
        <p><small>Team lead · Kathmandu</small>Yes, testing it now.<i className="route-progress" /></p>
      </div>
      <div className="route-chat is-sydney">
        <Image src="/assets/about/role.svg" alt="" width={64} height={64} />
        <p><small>Project manager · Sydney</small>Can the login fix go out today?<b className="route-done">✓ Fix is live</b></p>
      </div>
    </div>
  );
}
