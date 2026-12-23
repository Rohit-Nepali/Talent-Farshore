import { Reveal } from "@/components/ui/Reveal";
import type { City, HoursMode } from "@/content/hours";
import { useInView } from "@/hooks/useInView";
import { CLIENT_SHIFT } from "@/lib/timeZones";
import { CitySelect } from "./CitySelect";
import { HoursModes } from "./HoursModes";
import { HoursNote } from "./HoursNote";
import { HoursTotal } from "./HoursTotal";
import { HoursTrack } from "./HoursTrack";
import type { SharedDay } from "./types";

interface HoursPlannerProps {
  mode: HoursMode;
  city: City;
  day: SharedDay;
  onMode: (mode: HoursMode) => void;
  onCity: (city: City) => void;
}

export function HoursPlanner({ mode, city, day, onMode, onCity }: HoursPlannerProps) {
  // The bars fill and the total counts up once the comparison itself is on screen.
  const { ref, inView } = useInView({ rootMargin: "0px", threshold: 0.5 });
  const shown = inView && day !== null;
  return (
    <Reveal className="hours-box" delay={0.1}>
      <HoursModes active={mode} onChoose={onMode} />
      <CitySelect city={city} onChoose={onCity} />
      <div ref={ref}>
        <p>Your team · 9 am – 5 pm</p>
        <HoursTrack shift={CLIENT_SHIFT} shown={shown} />
        <p>
          Specialist · Kathmandu{" "}
          <span key={day?.shiftLabel} className="hours-shift">{day?.shiftLabel}</span>
        </p>
        <HoursTrack shift={day?.shift ?? CLIENT_SHIFT} shown={shown} specialist />
        <p className="muted">12 am → 12 am, your local time</p>
        <HoursTotal hours={shown ? day.sharedHours : 0} />
        <HoursNote mode={mode} />
      </div>
    </Reveal>
  );
}
