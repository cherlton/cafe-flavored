import React, { useMemo } from 'react';
import { OPERATING_HOURS } from '../../config/bookingConfig';

interface BookingCalendarProps {
  selectedDate: Date | null;
  onSelectDate: (date: Date) => void;
  reducedMotion?: boolean;
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export const BookingCalendar: React.FC<BookingCalendarProps> = ({
  selectedDate,
  onSelectDate,
}) => {
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const [viewMonth, setViewMonth] = React.useState(today.getMonth());
  const [viewYear, setViewYear] = React.useState(today.getFullYear());

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const goPrevMonth = () => {
    const isCurrentMonth = viewMonth === today.getMonth() && viewYear === today.getFullYear();
    if (isCurrentMonth) return;
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const isCurrentMonth = viewMonth === today.getMonth() && viewYear === today.getFullYear();

  const isDayDisabled = (day: number): boolean => {
    const date = new Date(viewYear, viewMonth, day);
    // Past days
    if (date < today) return true;
    // Check if the day-of-week is closed
    const dow = date.getDay();
    const hours = OPERATING_HOURS[dow];
    if (!hours || hours.closed) return true;
    return false;
  };

  const isDaySelected = (day: number): boolean => {
    if (!selectedDate) return false;
    return (
      selectedDate.getDate() === day &&
      selectedDate.getMonth() === viewMonth &&
      selectedDate.getFullYear() === viewYear
    );
  };

  const isToday = (day: number): boolean => {
    return (
      today.getDate() === day &&
      today.getMonth() === viewMonth &&
      today.getFullYear() === viewYear
    );
  };

  const handleDayClick = (day: number) => {
    if (isDayDisabled(day)) return;
    onSelectDate(new Date(viewYear, viewMonth, day));
  };

  // Build calendar grid
  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDayOfMonth; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div className="bg-surface-card rounded-[24px] p-6 border border-accent-dividerLine/15 shadow-soft">
      {/* Month Navigation */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={goPrevMonth}
          disabled={isCurrentMonth}
          className="w-10 h-10 rounded-full bg-accent-iconCircleBg text-brand-espresso flex items-center justify-center hover:bg-accent-dividerLine/50 active:scale-95 transition-all duration-200 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed focus:outline-2 focus:outline-offset-2 focus:outline-brand-coffeeBrown"
          aria-label="Previous month"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <h3 className="font-display font-semibold text-text-primary text-[18px]">
          {MONTHS[viewMonth]} {viewYear}
        </h3>

        <button
          onClick={goNextMonth}
          className="w-10 h-10 rounded-full bg-accent-iconCircleBg text-brand-espresso flex items-center justify-center hover:bg-accent-dividerLine/50 active:scale-95 transition-all duration-200 cursor-pointer focus:outline-2 focus:outline-offset-2 focus:outline-brand-coffeeBrown"
          aria-label="Next month"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Day Headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {DAYS.map((d) => (
          <div key={d} className="text-center font-body text-text-muted text-[11px] font-semibold tracking-[0.06em] uppercase py-2">
            {d}
          </div>
        ))}
      </div>

      {/* Day Cells */}
      <div className="grid grid-cols-7 gap-1" role="grid" aria-label="Calendar">
        {cells.map((day, idx) => {
          if (day === null) {
            return <div key={`empty-${idx}`} className="aspect-square" />;
          }

          const disabled = isDayDisabled(day);
          const selected = isDaySelected(day);
          const todayMark = isToday(day);

          return (
            <button
              key={day}
              onClick={() => handleDayClick(day)}
              disabled={disabled}
              aria-disabled={disabled}
              aria-selected={selected}
              aria-label={`${MONTHS[viewMonth]} ${day}, ${viewYear}${disabled ? ' (unavailable)' : ''}${selected ? ' (selected)' : ''}`}
              className={`aspect-square rounded-2xl flex items-center justify-center font-body text-[14px] font-medium transition-all duration-200 relative
                ${disabled
                  ? 'text-text-muted/40 cursor-not-allowed opacity-40'
                  : selected
                    ? 'bg-brand-coffeeBrown text-text-onDark shadow-soft scale-105'
                    : todayMark
                      ? 'bg-accent-iconCircleBg text-brand-espresso hover:bg-brand-coffeeBrown/20 cursor-pointer'
                      : 'text-text-primary hover:bg-accent-iconCircleBg cursor-pointer'
                }
                ${!disabled && !selected ? 'active:scale-95 focus:outline-2 focus:outline-offset-1 focus:outline-brand-coffeeBrown' : ''}
              `}
            >
              {day}
              {todayMark && !selected && (
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-brand-coffeeBrown" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
