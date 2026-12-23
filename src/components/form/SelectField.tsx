interface SelectFieldProps { label: string; options: readonly string[]; defaultValue?: string }

export function SelectField({ label, options, defaultValue }: SelectFieldProps) {
  return (
    <label className="field">
      <span>{label}</span>
      <select name={label} defaultValue={defaultValue}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}
