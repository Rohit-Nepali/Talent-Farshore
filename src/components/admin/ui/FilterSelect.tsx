interface FilterSelectProps {
  label: string;
  name: string;
  /** The choice that turns this filter off. */
  all: string;
  value: string | undefined;
  options: [value: string, label: string][];
}

export function FilterSelect({ label, name, all, value, options }: FilterSelectProps) {
  return (
    <label className="field">
      <span>{label}</span>
      <select name={name} defaultValue={value ?? ""}>
        <option value="">{all}</option>
        {options.map(([key, text]) => <option key={key} value={key}>{text}</option>)}
      </select>
    </label>
  );
}
