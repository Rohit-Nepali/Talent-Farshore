import { TextField } from "@/components/form/TextField";
import { PASSWORD_LENGTH } from "@/content/admin";

interface PasswordFieldProps { label: string; value: string; required?: boolean; onChange: (value: string) => void }

export function PasswordField({ label, value, required, onChange }: PasswordFieldProps) {
  return (
    <TextField
      label={label}
      type="password"
      autoComplete="new-password"
      required={required}
      minLength={PASSWORD_LENGTH.min}
      maxLength={PASSWORD_LENGTH.max}
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}
