"use client";

import { useState, type FormEvent } from "react";
import { TextField } from "@/components/form/TextField";
import { useAdminAction } from "@/hooks/useAdminAction";
import { adminRequest } from "@/lib/admin/request";
import type { AdminSession } from "@/lib/admin/types";
import { Button } from "../ui/Button";

export function NameForm({ user }: { user: AdminSession["user"] }) {
  const { pending, error, run, clearError } = useAdminAction();
  const [name, setName] = useState(user.name ?? "");
  const [nameError, setNameError] = useState("");
  const [notice, setNotice] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setNameError("");
    clearError();
    if (name.trim() === (user.name ?? "")) {
      setNotice("Nothing to save: your name hasn’t changed.");
      return;
    }
    setNotice("");
    run(
      () => adminRequest("PATCH", "/profile", { name }),
      () => setNotice(name.trim() ? "Your name is saved." : "Your name is removed."),
      // The API answers 400 only for a name it can't accept.
      ({ status, message }) => {
        if (status !== 400) return false;
        setNameError(message);
        form.querySelector("input")?.focus();
        return true;
      },
    );
  };
  return (
    <section className="admin-panel">
      <div className="admin-panel-head"><h2>Display name</h2></div>
      <form className="admin-form" onSubmit={submit}>
        <TextField label="Name" autoComplete="name" maxLength={100} value={name} error={nameError} onChange={(event) => setName(event.target.value)} />
        <p className="muted">Shown to other admins. Leave empty to show your email instead.</p>
        {error && <p className="admin-error" role="alert">{error}</p>}
        <div className="admin-actions">
          <Button type="submit" icon="check" label="Save name" loading={pending} />
          <p className="admin-notice" role="status">{notice}</p>
        </div>
      </form>
    </section>
  );
}
