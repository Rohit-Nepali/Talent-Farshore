import { dayLabel, monthGrid, monthLabel, startOfMonth } from "@/lib/bookingSlots";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

interface BookingCalendarProps {
  month: number;
  day: number;
  /** Days with bookable times, in order. */
  days: number[];
  onMonth: (month: number) => void;
  onDay: (day: number) => void;
}

export function BookingCalendar({ month, day, days, onMonth, onDay }: BookingCalendarProps) {
  const grid = monthGrid(month);
  const months = [...new Set(days.map((item) => startOfMonth(item)))];
  const position = months.indexOf(month);

  return (
    <div className="booking-calendar">
      <div className="calendar-nav">
        <button type="button" aria-label="Previous month" disabled={position <= 0} onClick={() => onMonth(months[position - 1])}>‹</button>
        <b aria-live="polite">{monthLabel(month)}</b>
        <button type="button" aria-label="Next month" disabled={position >= months.length - 1} onClick={() => onMonth(months[position + 1])}>›</button>
      </div>
      <div className="calendar-grid" aria-hidden="true">
        {WEEKDAYS.map((weekday) => <span key={weekday}>{weekday}</span>)}
      </div>
      <div className="calendar-grid" role="group" aria-label="Choose a day">
        {grid.days.map((item, index) => (
          <button
            key={item}
            type="button"
            style={index === 0 ? { gridColumnStart: grid.blanks + 1 } : undefined}
            disabled={!days.includes(item)}
            aria-pressed={item === day}
            aria-label={dayLabel(item)}
            onClick={() => onDay(item)}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
