"use client";

import { MailFormFooter } from "@/components/form/MailFormFooter";
import { SelectField } from "@/components/form/SelectField";
import { TextField } from "@/components/form/TextField";
import { OPEN_ROLES } from "@/content/talent";
import { mailEntries } from "@/hooks/useMailForm";
import { useSubmit } from "@/hooks/useSubmit";
import { applicationBody } from "@/lib/submissions";

const ROLES = [...OPEN_ROLES.map(({ name }) => name), "Another role"];

export function ApplyForm({ role }: { role?: string }) {
  const { state, error, submit } = useSubmit("/applications");
  return (
    <form
      className="form-card"
      onSubmit={(event) => {
        event.preventDefault();
        void submit(applicationBody(mailEntries(event.currentTarget)));
      }}
    >
      <TextField label="Full name" autoComplete="name" required />
      <TextField label="Email address" type="email" autoComplete="email" required />
      <SelectField label="Role" options={ROLES} defaultValue={role} />
      <TextField label="GitHub or LinkedIn URL" type="url" placeholder="https://" required />
      <MailFormFooter button="Send my profile" state={state} error={error} sentText="Thanks, our team has your profile." />
    </form>
  );
}
