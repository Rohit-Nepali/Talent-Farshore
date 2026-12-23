"use client";

import { useState } from "react";
import { CALL } from "@/content/booking";
import { dayLabel, startOfMonth, zoneLabel } from "@/lib/bookingSlots";
import { BookingCalendar } from "./BookingCalendar";
import { TimePicker } from "./TimePicker";

interface TimeStepProps {
  /** False in the prerendered page. */
  ready: boolean;
  slotsByDay: Map<number, number[]>;
  timeZone: string;
  selected?: number;
  /** The time chosen earlier can no longer be booked. */
  expired: boolean;
  onChange: (time?: number) => void;
  onNext: () => void;
  onFlexible: () => void;
}

export function TimeStep({ ready, slotsByDay, timeZone, selected, expired, onChange, onNext, onFlexible }: TimeStepProps) {
  const [pickedMonth, setPickedMonth] = useState<number | null>(null);
  const [pickedDay, setPickedDay] = useState<number | null>(null);

  const days = [...slotsByDay.keys()];
  const month = pickedMonth ?? startOfMonth(days[0] ?? 0);
  // Until a day is picked, the first available one in the month is open.
  const day =
    pickedDay !== null && slotsByDay.has(pickedDay)
      ? pickedDay
      : days.find((item) => startOfMonth(item) === month);

  // A time belongs to its date, so another date starts without one.
  const showMonth = (next: number) => {
    setPickedMonth(next);
    setPickedDay(null);
    onChange(undefined);
  };
  const showDay = (next: number) => {
    setPickedDay(next);
    if (next !== day) onChange(undefined);
  };

  return (
    <>
      <h3 tabIndex={-1}>Pick a time that suits you</h3>
      <p className="muted">
        {CALL.minutes} minutes on Zoom. Times are shown in <b>{zoneLabel(timeZone)}</b>.
      </p>
      <div className="booking-picker">
        {ready && day !== undefined && (
          <>
            <BookingCalendar month={month} day={day} days={days} onMonth={showMonth} onDay={showDay} />
            <div className="booking-times">
              <b aria-live="polite">{dayLabel(day)}</b>
              <TimePicker
                key={day}
                slots={slotsByDay.get(day) ?? []}
                timeZone={timeZone}
                selected={selected}
                onChange={onChange}
              />
              <p className="time-expired" role="status">
                {expired && "The time you chose is now too soon to book. Please pick another."}
              </p>
            </div>
          </>
        )}
      </div>
      <button type="button" className="text-button" onClick={onFlexible}>
        None of these work? Ask us to email you some times
      </button>
      <div className="booking-actions">
        <button type="button" className="btn" disabled={selected === undefined} onClick={onNext}>Next</button>
      </div>
    </>
  );
}
