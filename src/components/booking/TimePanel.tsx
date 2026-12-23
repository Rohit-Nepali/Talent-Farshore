import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { availableValues, findSlot, pickValue, TIME_COLUMNS, toTimeOption, type TimeDraft } from "@/lib/timePicker";
import { TimeColumn } from "./TimeColumn";

interface TimePanelProps {
  id: string;
  slots: number[];
  timeZone: string;
  selected?: number;
  onClear: () => void;
  onConfirm: (slot: number) => void;
}

/** Hour, minute and AM/PM. Nothing is chosen until OK. */
export function TimePanel({ id, slots, timeZone, selected, onClear, onConfirm }: TimePanelProps) {
  const ref = useRef<HTMLDivElement>(null);
  const options = slots.map((slot) => toTimeOption(slot, timeZone));
  const [draft, setDraft] = useState<TimeDraft>(() => (selected === undefined ? {} : toTimeOption(selected, timeZone)));
  const slot = findSlot(options, draft);
  const confirm = () => {
    if (slot !== undefined) onConfirm(slot);
  };

  useEffect(() => {
    ref.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus({ preventScroll: true });
    ref.current?.scrollIntoView({ block: "nearest" });
  }, []);

  const changeColumn = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const column = (event.target as Element).closest(".time-column");
    const next = event.key === "ArrowLeft" ? column?.previousElementSibling : column?.nextElementSibling;
    next?.querySelector<HTMLElement>('[tabindex="0"]')?.focus({ preventScroll: true });
  };

  return (
    <div ref={ref} id={id} className="time-panel" role="dialog" aria-label="Select time">
      <div className="time-columns" onKeyDown={changeColumn}>
        {TIME_COLUMNS.map(({ id: column, label, values }) => (
          <TimeColumn
            key={column}
            label={label}
            values={values}
            available={availableValues(options, draft, column)}
            selected={draft[column]}
            onPick={(value) => setDraft(pickValue(options, draft, column, value))}
            onConfirm={confirm}
          />
        ))}
      </div>
      <div className="time-footer">
        <button
          type="button"
          className="text-button"
          onClick={() => {
            setDraft({});
            onClear();
          }}
        >
          Clear
        </button>
        <button type="button" className="btn" disabled={slot === undefined} onClick={confirm}>OK</button>
      </div>
    </div>
  );
}
