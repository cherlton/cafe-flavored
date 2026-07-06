import React from 'react';
import { generateTimeSlots, formatTime } from '../../config/bookingConfig';

interface TimeSlotsProps {
  selectedDate: Date | null;
  selectedTime: string | null;
  onSelectTime: (time: string) => void;
  reducedMotion?: boolean;
}

export const TimeSlots: React.FC<TimeSlotsProps> = ({
  selectedDate,
  selectedTime,
  onSelectTime,
}) => {
  if (!selectedDate) {
    return (
      <div className="bg-surface-card rounded-[24px] p-6 border border-accent-dividerLine/15 shadow-soft">
        <h3 className="font-display font-semibold text-text-primary text-[18px] mb-4">Select a Time</h3>
        <div className="text-center py-8">
          <p className="font-body text-text-muted text-[14px]">Please select a date first to see available time slots.</p>
        </div>
      </div>
    );
  }

  const dayOfWeek = selectedDate.getDay();
  const slots = generateTimeSlots(dayOfWeek);

  // Filter out past times if the selected date is today
  const now = new Date();
  const isToday =
    selectedDate.getDate() === now.getDate() &&
    selectedDate.getMonth() === now.getMonth() &&
    selectedDate.getFullYear() === now.getFullYear();

  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  const availableSlots = slots.filter((slot) => {
    if (!isToday) return true;
    const [h, m] = slot.split(':').map(Number);
    return h * 60 + m > currentMinutes;
  });

  const dateStr = selectedDate.toLocaleDateString('en-ZA', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <div className="bg-surface-card rounded-[24px] p-6 border border-accent-dividerLine/15 shadow-soft">
      <h3 className="font-display font-semibold text-text-primary text-[18px] mb-2">Select a Time</h3>
      <p className="font-body text-text-muted text-[12px] mb-5">{dateStr}</p>

      {availableSlots.length === 0 ? (
        <div className="text-center py-8">
          <p className="font-body text-text-muted text-[14px]">No available time slots for this date. Please choose another day.</p>
        </div>
      ) : (
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2" role="listbox" aria-label="Available time slots">
          {availableSlots.map((slot) => {
            const isSelected = selectedTime === slot;
            return (
              <button
                key={slot}
                onClick={() => onSelectTime(slot)}
                role="option"
                aria-selected={isSelected}
                className={`rounded-xl py-2.5 px-3 font-body text-[13px] font-medium transition-all duration-200 cursor-pointer focus:outline-2 focus:outline-offset-1 focus:outline-brand-coffeeBrown
                  ${isSelected
                    ? 'bg-brand-coffeeBrown text-text-onDark shadow-soft scale-[1.03]'
                    : 'bg-accent-iconCircleBg/50 text-text-primary hover:bg-accent-iconCircleBg hover:text-brand-espresso active:scale-95'
                  }`}
              >
                {formatTime(slot)}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
