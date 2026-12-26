interface CheckboxGroupProps {
  legend: string;
  options: { value: string; label: string; hint?: string }[];
  selected: string[];
  onChange?: (selected: string[]) => void;
}

/** Read-only without `onChange`. */
export function CheckboxGroup({ legend, options, selected, onChange }: CheckboxGroupProps) {
  const toggle = (value: string) =>
    onChange?.(selected.includes(value) ? selected.filter((item) => item !== value) : [...selected, value]);
  return (
    <fieldset className="admin-checks" disabled={!onChange}>
      <legend>{legend}</legend>
      {options.map(({ value, label, hint }) => (
        <label key={value}>
          <input type="checkbox" checked={selected.includes(value)} onChange={() => toggle(value)} />
          <span>{label}{hint && <small>{hint}</small>}</span>
        </label>
      ))}
    </fieldset>
  );
}
