import { useId, type InputHTMLAttributes, type ReactNode } from "react";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  /** What is wrong with the value, shown under the field. */
  error?: string;
  /** A button shown inside the right end of the input. */
  action?: ReactNode;
}

export function TextField({ label, required, error, action, ...input }: TextFieldProps) {
  const id = useId();
  // Named by its label text alone, so the error is read as a description and not twice, and the action isn't part of the name.
  const named = (error || action) && { "aria-labelledby": `${id}-label` };
  const invalid = error && { "aria-invalid": true, "aria-describedby": `${id}-error` };
  const field = <input name={label} required={required} {...named} {...invalid} {...input} />;
  return (
    <label className="field">
      <span id={`${id}-label`}>
        {label}
        {required && " *"}
      </span>
      {action ? <span className="field-box">{field}{action}</span> : field}
      {error && <span id={`${id}-error`} className="field-error">{error}</span>}
    </label>
  );
}
