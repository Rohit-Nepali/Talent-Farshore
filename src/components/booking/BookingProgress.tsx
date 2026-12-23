import type { BookingStep } from "./types";

const STEPS: { id: BookingStep; label: string }[] = [
  { id: "time", label: "Time" },
  { id: "details", label: "Your details" },
  { id: "send", label: "Send" },
];

export function BookingProgress({ step }: { step: BookingStep }) {
  // The confirmation is still part of sending.
  const current = step === "done" ? "send" : step;
  const active = STEPS.findIndex(({ id }) => id === current);
  return (
    <ol className="booking-progress">
      {STEPS.map(({ id, label }, index) => (
        <li key={id} className={index <= active ? "is-reached" : undefined} aria-current={id === current ? "step" : undefined}>
          {label}
        </li>
      ))}
    </ol>
  );
}
