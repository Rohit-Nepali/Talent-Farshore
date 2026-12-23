"use client";

import { useRouter } from "next/navigation";
import { Suspense, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ArrowLeftIcon } from "@/components/icons/ArrowLeftIcon";
import type { MailEntry } from "@/hooks/useMailForm";
import { useNow } from "@/hooks/useNow";
import { getSlotsByDay } from "@/lib/bookingSlots";
import { hasPreviousPage } from "@/lib/previousPage";
import { BookingDone } from "./BookingDone";
import { BookingForm } from "./BookingForm";
import { BookingFormPrefilled } from "./BookingFormPrefilled";
import { BookingProgress } from "./BookingProgress";
import { BookingReview } from "./BookingReview";
import { TimeStep } from "./TimeStep";
import type { BookingStep, CallTime } from "./types";

/** Times that are now too soon drop out of the calendar. */
const REFRESH_MS = 300_000;

const isExpired = (time: CallTime | undefined, slotsByDay: Map<number, number[]>) =>
  typeof time === "number" && ![...slotsByDay.values()].some((slots) => slots.includes(time));

/** Pick a time, add your details, check and send. Steps stay mounted, so going back keeps every answer. */
export function BookingFlow() {
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const now = useNow(REFRESH_MS);
  const [step, setStep] = useState<BookingStep>("time");
  /** Undefined until the visitor chooses. */
  const [time, setTime] = useState<CallTime | undefined>(undefined);
  const [details, setDetails] = useState<MailEntry[]>([]);
  const timeZone = now ? Intl.DateTimeFormat().resolvedOptions().timeZone : "Australia/Sydney";
  /** When a step forward last checked the clock. It can be ahead of `now`, for example after the computer slept. */
  const [checkedAt, setCheckedAt] = useState(0);
  const current = now && Math.max(now.getTime(), checkedAt);
  const slotsByDay = useMemo(
    () => (current ? getSlotsByDay(current, timeZone) : new Map<number, number[]>()),
    [current, timeZone],
  );
  const expired = isExpired(time, slotsByDay);

  const goTo = (next: BookingStep) => {
    flushSync(() => setStep(next));
    const card = ref.current;
    card?.querySelector<HTMLElement>(`[data-step="${next}"] h3`)?.focus({ preventScroll: true });
    if (card && card.getBoundingClientRect().top < 0) card.scrollIntoView();
  };
  /** Forward, unless the chosen time has become too soon to book in the meantime. */
  const advance = (next: BookingStep) => {
    const at = Date.now();
    const tooLate = isExpired(time, getSlotsByDay(at, timeZone));
    setCheckedAt(at);
    goTo(tooLate ? "time" : next);
    return !tooLate;
  };
  const goBack = () => {
    if (step === "send") goTo("details");
    else if (step === "details") goTo("time");
    else if (hasPreviousPage()) router.back();
    else router.push("/");
  };

  const chosen = { time: time ?? null, timeZone };
  const form = {
    ...chosen,
    onNext: (entries: MailEntry[]) => {
      setDetails(entries);
      advance("send");
    },
  };

  return (
    <div ref={ref} className="booking-card">
      {step !== "done" && (
        <button type="button" className="booking-back" onClick={goBack}>
          <ArrowLeftIcon />
          Back
        </button>
      )}
      <BookingProgress step={step} />
      <div data-step="time" hidden={step !== "time"}>
        <TimeStep
          ready={now !== null}
          slotsByDay={slotsByDay}
          timeZone={timeZone}
          selected={expired ? undefined : (time ?? undefined)}
          expired={expired}
          onChange={setTime}
          onNext={() => advance("details")}
          onFlexible={() => {
            setTime(null);
            goTo("details");
          }}
        />
      </div>
      <div data-step="details" hidden={step !== "details"}>
        <Suspense fallback={<BookingForm {...form} />}>
          <BookingFormPrefilled {...form} />
        </Suspense>
      </div>
      <div data-step="send" hidden={step !== "send"}>
        <BookingReview {...chosen} details={details} onSend={() => advance("done")} />
      </div>
      <div data-step="done" hidden={step !== "done"}>
        <BookingDone {...chosen} onEdit={() => goTo("details")} />
      </div>
    </div>
  );
}
