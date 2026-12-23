import type { InputHTMLAttributes } from "react";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function TextField({ label, required, ...input }: TextFieldProps) {
  return (
    <label className="field">
      <span>
        {label}
        {required && " *"}
      </span>
      <input name={label} required={required} {...input} />
    </label>
  );
}
