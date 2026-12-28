import { TextField } from "@/components/form/TextField";
import { PASSWORD_LENGTH } from "@/content/admin";

interface PasswordFieldProps { label: string; value: string; required?: boolean; error?: string; onChange: (value: string) => void }

/** No maxLength: it would cut a long pasted password without saying so. */
export function PasswordField({ label, value, required, error, onChange }: PasswordFieldProps) {
  return (
    <TextField
      label={label}
      type="password"
      autoComplete="new-password"
      required={required}
      minLength={PASSWORD_LENGTH.min}
      value={value}
      error={error}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}
