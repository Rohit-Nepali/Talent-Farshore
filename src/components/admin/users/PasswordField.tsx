"use client";

import { useState, type ComponentProps } from "react";
import { TextField } from "@/components/form/TextField";
import { AdminIcon } from "@/components/icons/AdminIcon";
import { PASSWORD_LENGTH } from "@/content/admin";

interface PasswordFieldProps extends Omit<ComponentProps<typeof TextField>, "type" | "action" | "onChange"> {
  /** Asks for the password already in use, so the rules for a new one don't apply. */
  current?: boolean;
  onChange: (value: string) => void;
}

/** No maxLength on a new password: it would cut a long pasted one without saying so. */
export function PasswordField({ current, onChange, ...input }: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const toggleLabel = `${visible ? "Hide" : "Show"} ${input.label.toLowerCase()}`;
  return (
    <TextField
      autoComplete={current ? "current-password" : "new-password"}
      minLength={current ? undefined : PASSWORD_LENGTH.min}
      // Browser spell checkers can send visible text to a server.
      spellCheck={false}
      autoCapitalize="none"
      {...input}
      type={visible ? "text" : "password"}
      onChange={(event) => onChange(event.target.value)}
      action={
        // Preventing mousedown keeps the focus in the input.
        <button type="button" aria-label={toggleLabel} title={toggleLabel} onMouseDown={(event) => event.preventDefault()} onClick={() => setVisible(!visible)}>
          <AdminIcon name={visible ? "eyeOff" : "eye"} />
        </button>
      }
    />
  );
}
