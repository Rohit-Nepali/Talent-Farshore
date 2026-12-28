"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { TextField } from "@/components/form/TextField";
import { PASSWORD_LENGTH } from "@/content/admin";
import { useAdminAction } from "@/hooks/useAdminAction";
import { passwordErrors, type PasswordChange } from "@/lib/admin/passwordErrors";
import { adminRequest } from "@/lib/admin/request";
import { Button } from "../ui/Button";
import { PasswordField } from "../users/PasswordField";

const EMPTY: PasswordChange = { current: "", next: "", repeat: "" };

export function PasswordForm({ email }: { email: string }) {
  const { pending, error, run } = useAdminAction();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<PasswordChange>>({});
  const [notice, setNotice] = useState("");

  useEffect(() => {
    formRef.current?.querySelector<HTMLInputElement>('[aria-invalid="true"]')?.focus();
  }, [errors]);

  const set = (field: keyof PasswordChange) => (value: string) => setValues((before) => ({ ...before, [field]: value }));
  const submit = (event: FormEvent) => {
    event.preventDefault();
    setNotice("");
    const found = passwordErrors(values, PASSWORD_LENGTH);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    run(
      () => adminRequest("POST", "/profile/password", { currentPassword: values.current, newPassword: values.next }),
      () => {
        setValues(EMPTY);
        setNotice("Your password is changed. Other devices are signed out.");
      },
      // The API answers 422 only for a wrong current password.
      ({ status, message }) => {
        if (status === 422) setErrors({ current: message });
        return status === 422;
      },
    );
  };
  return (
    <section className="admin-panel">
      <div className="admin-panel-head"><h2>Password</h2></div>
      {/* POST, so a submit before the script loads never puts a password in the address bar. */}
      <form ref={formRef} className="admin-form" method="post" noValidate onSubmit={submit}>
        {/* Tells password managers which account to update. */}
        <input type="text" name="username" autoComplete="username" value={email} readOnly hidden />
        <TextField
          label="Current password"
          type="password"
          autoComplete="current-password"
          required
          maxLength={PASSWORD_LENGTH.max}
          value={values.current}
          error={errors.current}
          onChange={(event) => set("current")(event.target.value)}
        />
        <div className="admin-field-pair">
          <PasswordField label="New password" required value={values.next} error={errors.next} onChange={set("next")} />
          <PasswordField label="Repeat new password" required value={values.repeat} error={errors.repeat} onChange={set("repeat")} />
        </div>
        <p className="muted">At least {PASSWORD_LENGTH.min} characters. Changing it signs you out on other devices.</p>
        {error && <p className="admin-error" role="alert">{error}</p>}
        <div className="admin-actions">
          <Button type="submit" icon="lock" label="Change password" loading={pending} />
          <p className="admin-notice" role="status">{notice}</p>
        </div>
      </form>
    </section>
  );
}
