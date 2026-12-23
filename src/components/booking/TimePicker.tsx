import { useEffect, useId, useRef, useState } from "react";
import { ClockIcon } from "@/components/icons/ClockIcon";
import { timeLabel } from "@/lib/bookingSlots";
import { TimePanel } from "./TimePanel";

interface TimePickerProps {
  /** The bookable times of the chosen day. */
  slots: number[];
  timeZone: string;
  selected?: number;
  onChange: (slot?: number) => void;
}

export function TimePicker({ slots, timeZone, selected, onChange }: TimePickerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const [open, setOpen] = useState(false);
  const label = selected === undefined ? undefined : timeLabel(selected, timeZone);

  const closeToInput = () => {
    setOpen(false);
    inputRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  return (
    <div
      ref={ref}
      className="time-picker"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) closeToInput();
      }}
    >
      <button
        ref={inputRef}
        type="button"
        className={label ? "time-input" : "time-input is-empty"}
        aria-label={label ? `Time: ${label}` : undefined}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => setOpen(!open)}
        onKeyDown={(event) => {
          if (event.key !== "ArrowDown" || open) return;
          event.preventDefault();
          setOpen(true);
        }}
      >
        {label ?? "Select time"}
        <ClockIcon />
      </button>
      {open && (
        <TimePanel
          id={panelId}
          slots={slots}
          timeZone={timeZone}
          selected={selected}
          onClear={() => onChange(undefined)}
          onConfirm={(slot) => {
            onChange(slot);
            closeToInput();
          }}
        />
      )}
    </div>
  );
}
