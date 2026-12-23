"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import type { City, HoursMode } from "@/content/hours";
import { useNow } from "@/hooks/useNow";
import { getSharedDay } from "@/lib/timeZones";
import { HoursPlanner } from "./HoursPlanner";

export function SharedHours() {
  const [mode, setMode] = useState<HoursMode>("australian");
  const [city, setCity] = useState<City>("Sydney");
  const now = useNow();
  const day = now && getSharedDay(city, mode, now);

  return (
    <section id="hours" className="hours">
      <div className="wrap">
        <Reveal className="hours-copy">
          <h2>Time zones, <span className="text-accent">sorted before day one.</span></h2>
          <p className="muted">
            Kathmandu is about four to five hours behind Australia’s east coast. Choose how much of your
            day you want to share, and we’ll hire for that arrangement from the start. We agree on
            working hours with you and each candidate before making an offer.
          </p>
        </Reveal>
        <HoursPlanner mode={mode} city={city} day={day} onMode={setMode} onCity={setCity} />
      </div>
    </section>
  );
}
