import { useId, type InputHTMLAttributes } from "react";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  /** What is wrong with the value, shown under the field. */
  error?: string;
}

export function TextField({ label, required, error, ...input }: TextFieldProps) {
  const id = useId();
  // Named by its label text alone, so the error is read as a description and not twice.
  const invalid = error && { "aria-invalid": true, "aria-labelledby": `${id}-label`, "aria-describedby": `${id}-error` };
  return (
    <label className="field">
      <span id={`${id}-label`}>
        {label}
        {required && " *"}
      </span>
      <input name={label} required={required} {...invalid} {...input} />
      {error && <span id={`${id}-error`} className="field-error">{error}</span>}
    </label>
  );
}
