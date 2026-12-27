"use client";

import { useState } from "react";
import { SelectField } from "@/components/form/SelectField";
import { TextField } from "@/components/form/TextField";
import { START_TIMES, TEAM_SIZES } from "@/content/booking";
import { mailEntries, type MailEntry } from "@/hooks/useMailForm";
import { ChosenTime } from "./ChosenTime";
import type { CallTime } from "./types";

export interface BookingFormProps {
  need?: string;
  time: CallTime;
  timeZone: string;
  onNext: (details: MailEntry[]) => void;
}

export function BookingForm({ need = "", time, timeZone, onNext }: BookingFormProps) {
  const [valid, setValid] = useState(false);
  return (
    <>
      <h3 tabIndex={-1}>Tell us about the role</h3>
      <ChosenTime time={time} timeZone={timeZone} />
      <form
        className="booking-form"
        // Browsers can restore answers after a reload without a change event.
        ref={(form) => {
          if (form) setValid(form.checkValidity());
        }}
        onChange={(event) => setValid(event.currentTarget.checkValidity())}
        onSubmit={(event) => {
          event.preventDefault();
          onNext(mailEntries(event.currentTarget));
        }}
      >
        <TextField label="Your name" autoComplete="name" required />
        <TextField label="Work email" type="email" autoComplete="email" required />
        <TextField label="Company" autoComplete="organization" required />
        <SelectField label="Team size" options={Object.values(TEAM_SIZES)} defaultValue={TEAM_SIZES.ELEVEN_TO_FIFTY} />
        <TextField
          label="Role, skills or project"
          placeholder="e.g. Senior React and Node.js engineer"
          defaultValue={need}
          required
        />
        <SelectField label="Preferred start" options={Object.values(START_TIMES)} />
        <div className="form-footer">
          <button type="submit" className="btn" disabled={!valid}>Next</button>
          {!valid && <p>Fill in every field marked *, with a valid work email, to continue.</p>}
        </div>
      </form>
    </>
  );
}
