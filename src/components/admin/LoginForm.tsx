"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { TextField } from "@/components/form/TextField";
import { adminRequest, leaveTo } from "@/lib/admin/request";
import { Button } from "./ui/Button";

export function LoginForm() {
  const expired = useSearchParams().has("expired");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setPending(true);
    setError("");
    const result = await adminRequest("POST", "/auth/login", { email, password });
    if (result.ok) {
      leaveTo("/admin");
      return;
    }
    setError(result.message);
    setPending(false);
  };
  return (
    // POST, so a submit before the script loads never puts the password in the address bar.
    <form className="admin-form" method="post" onSubmit={submit}>
      {expired && !error && <p className="admin-info" role="status">Your session has ended. Sign in again to continue.</p>}
      <TextField label="Email" type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} />
      <TextField label="Password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} />
      {error && <p className="admin-error" role="alert">{error}</p>}
      <Button type="submit" icon="logIn" label="Sign in" loading={pending} />
    </form>
  );
}
