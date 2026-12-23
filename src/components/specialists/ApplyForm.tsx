"use client";

import { MailFormFooter } from "@/components/form/MailFormFooter";
import { SelectField } from "@/components/form/SelectField";
import { TextField } from "@/components/form/TextField";
import { OPEN_ROLES } from "@/content/talent";
import { useMailForm } from "@/hooks/useMailForm";

const ROLES = [...OPEN_ROLES.map(({ name }) => name), "Another role"];

export function ApplyForm({ role }: { role?: string }) {
  const { opened, onSubmit } = useMailForm("Specialist application");
  return (
    <form className="form-card" onSubmit={onSubmit}>
      <TextField label="Full name" autoComplete="name" required />
      <TextField label="Email address" type="email" autoComplete="email" required />
      <SelectField label="Role" options={ROLES} defaultValue={role} />
      <TextField label="GitHub or LinkedIn URL" type="url" placeholder="https://" required />
      <MailFormFooter button="Send my profile" opened={opened} />
    </form>
  );
}
