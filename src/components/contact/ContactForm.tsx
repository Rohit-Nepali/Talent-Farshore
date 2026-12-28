"use client";

import { CompanyFields } from "@/components/form/CompanyFields";
import { MailFormFooter } from "@/components/form/MailFormFooter";
import { SelectField } from "@/components/form/SelectField";
import { START_TIMES } from "@/content/booking";
import { HELP_OPTIONS, REPLY_TIME } from "@/content/contact";
import { mailEntries } from "@/hooks/useMailForm";
import { useSubmit } from "@/hooks/useSubmit";
import { contactBody } from "@/lib/submissions";

export function ContactForm() {
  const { state, error, submit } = useSubmit("/bookings");
  return (
    <form
      className="form-card"
      onSubmit={(event) => {
        event.preventDefault();
        const form = event.currentTarget;
        // The browser counts spaces as an answer, so trim and check again.
        for (const field of form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea")) field.value = field.value.trim();
        if (form.reportValidity()) void submit(contactBody(mailEntries(form)));
      }}
    >
      <CompanyFields />
      <SelectField label="What can we help with?" options={HELP_OPTIONS} />
      <SelectField label="Preferred start" options={Object.values(START_TIMES)} />
      <label className="field field-wide">
        <span>Role, skills or project *</span>
        <textarea name="Role, skills or project" rows={5} maxLength={900} placeholder="e.g. A senior React engineer to join our product team" required />
      </label>
      <MailFormFooter button="Send a brief" state={state} error={error} sentText={`Thanks, we’ve got your message. We’ll reply within ${REPLY_TIME}.`} />
    </form>
  );
}
