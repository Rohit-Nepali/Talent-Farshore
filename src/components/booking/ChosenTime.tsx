import { CALL } from "@/content/booking";
import { OFFICE } from "@/content/company";
import { slotLabel, zoneLabel } from "@/lib/bookingSlots";
import type { CallTime } from "./types";

export function ChosenTime({ time, timeZone }: { time: CallTime; timeZone: string }) {
  return (
    <p className="chosen-time">
      <b>{time === null ? "We’ll email you some times" : slotLabel(time, timeZone)}</b>
      <span>
        {time !== null && timeZone !== OFFICE.timeZone && `${zoneLabel(timeZone)} · ${slotLabel(time, OFFICE.timeZone)} in Sydney · `}
        {CALL.minutes} minutes · Zoom
      </span>
    </p>
  );
}
