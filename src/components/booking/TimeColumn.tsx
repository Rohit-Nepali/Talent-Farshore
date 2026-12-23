import { useEffect, useId, useRef, type KeyboardEvent } from "react";

interface TimeColumnProps {
  label: string;
  values: string[];
  available: Set<string>;
  selected?: string;
  onPick: (value: string) => void;
  /** Enter on the value that is already selected. */
  onConfirm: () => void;
}

export function TimeColumn({ label, values, available, selected, onPick, onConfirm }: TimeColumnProps) {
  const labelId = useId();
  const listRef = useRef<HTMLUListElement>(null);
  const enabled = values.filter((value) => available.has(value));
  /** The one value in the tab order. */
  const active = selected !== undefined && available.has(selected) ? selected : enabled[0];

  // Keep the active value in view, clear of the fade, and focused while the arrow keys move it.
  useEffect(() => {
    const list = listRef.current;
    const item = list?.querySelector<HTMLElement>('[tabindex="0"]');
    if (!list || !item) return;
    const end = item.offsetTop + item.offsetHeight;
    const fade = parseFloat(getComputedStyle(list).paddingBottom);
    if (item.offsetTop < list.scrollTop || end > list.scrollTop + list.clientHeight - fade) {
      list.scrollTop = item.offsetTop;
    }
    if (list.contains(document.activeElement)) item.focus({ preventScroll: true });
  }, [active]);

  const onKeyDown = (event: KeyboardEvent, value: string) => {
    const index = enabled.indexOf(value);
    const target = {
      ArrowDown: enabled[index + 1] ?? enabled[0],
      ArrowUp: enabled[index - 1] ?? enabled.at(-1),
      Home: enabled[0],
      End: enabled.at(-1),
      " ": value,
      Enter: value,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    if (event.key === "Enter" && value === selected) onConfirm();
    else onPick(target);
  };

  return (
    <div className="time-column">
      <span id={labelId}>{label}</span>
      <ul ref={listRef} role="listbox" aria-labelledby={labelId}>
        {values.map((value) => (
          <li
            key={value}
            role="option"
            tabIndex={value === active ? 0 : -1}
            aria-selected={value === selected}
            aria-disabled={!available.has(value)}
            onClick={available.has(value) ? () => onPick(value) : undefined}
            onKeyDown={(event) => onKeyDown(event, value)}
          >
            {value}
          </li>
        ))}
      </ul>
    </div>
  );
}
