import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { easingEntrance } from '../motionTokens';

interface QuickBookingProps {
  reducedMotion?: boolean;
}

const seatTypes = [
  "Writer's Nook (1-seater)",
  'Booth (2–4 people)',
  'Quiet Corner',
  'Window Seat',
  'Long Table',
  'Custom seat',
];

export const QuickBooking: React.FC<QuickBookingProps> = ({ reducedMotion = false }) => {
  const navigate = useNavigate();

  // Get tomorrow's date formatted as YYYY-MM-DD for default
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];

  const [selectedSeat, setSelectedSeat] = useState<string>("Window Seat");
  const [date, setDate] = useState<string>(tomorrowStr);
  const [timeSlot, setTimeSlot] = useState<string>("Morning (8AM – 12PM)");
  const [duration, setDuration] = useState<string>("2 Hours");
  const [partySize, setPartySize] = useState<string>("2");

  const handleReserve = () => {
    // Navigate to /booking with the selected quick booking parameters in route state
    navigate('/booking', {
      state: {
        quickBooking: {
          seatType: selectedSeat,
          date: new Date(date),
          timeSlot: timeSlot,
          duration: duration,
          partySize: partySize,
        },
      },
    });
    // Smooth scroll to top on redirect
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="quick-booking"
      className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-16 md:py-24"
      aria-label="Reserve your space"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left side: Copy + Image */}
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: -30 }}
          whileInView={reducedMotion ? {} : { opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: easingEntrance }}
        >
          <h2 className="font-display font-semibold text-text-primary text-[32px] sm:text-[40px] leading-[1.15] tracking-[-0.01em] mb-2">
            Reserve Your{' '}
            <span className="text-brand-terracotta">Creative Space.</span>
          </h2>
          <span className="font-body text-brand-terracotta text-[12px] font-semibold tracking-[0.04em] uppercase block mb-4">
            Quick Access to Booking
          </span>
          <p className="font-body text-text-secondary text-[14px] leading-relaxed mb-8 max-w-[420px]">
            Whether you're brewing ideas or sipping inspiration, your space awaits. Choose
            your corner, set your hours, and <strong className="text-text-primary">make magic happen.</strong>
          </p>

          {/* Lifestyle image */}
          <div className="rounded-[20px] overflow-hidden shadow-medium">
            <img
              src="/about-lifestyle.png"
              alt="People collaborating at a cozy café table"
              className="w-full h-[260px] sm:h-[320px] object-cover"
            />
          </div>
        </motion.div>

        {/* Right side: Booking preview card */}
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: 30 }}
          whileInView={reducedMotion ? {} : { opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.15, ease: easingEntrance }}
          className="bg-surface-card rounded-[24px] border border-accent-dividerLine/20 shadow-cardLift p-6 sm:p-8"
        >
          <h3 className="font-display font-semibold text-text-primary text-[22px] mb-1">
            Quick Access Booking
          </h3>
          <p className="font-body text-text-secondary text-[13px] mb-6">
            Reserve Your Creative Space.
          </p>

          {/* Seat Type Selection */}
          <div className="mb-5">
            <label className="font-body text-text-primary text-[12.5px] font-semibold block mb-3">
              Choose Seat Type
            </label>
            <div className="flex flex-wrap gap-2">
              {seatTypes.map((seat) => (
                <button
                  key={seat}
                  onClick={() => setSelectedSeat(seat)}
                  type="button"
                  className={`px-3.5 py-2 rounded-full text-[12px] font-body font-medium border transition-all duration-200 cursor-pointer ${
                    selectedSeat === seat
                      ? 'bg-brand-cta text-text-onDark border-brand-cta shadow-soft'
                      : 'bg-surface-cardAlt text-text-secondary border-accent-dividerLine/20 hover:border-brand-terracotta/40 hover:text-text-primary'
                  }`}
                >
                  {seat}
                </button>
              ))}
            </div>
          </div>

          {/* Date & Time Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
            <div>
              <label htmlFor="quick-date" className="font-body text-text-primary text-[12.5px] font-semibold block mb-2">
                Date
              </label>
              <div className="relative">
                <input
                  id="quick-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-accent-dividerLine/30 bg-white/60 text-text-primary text-[13.5px] font-body focus:outline-none focus:border-brand-terracotta focus:ring-1 focus:ring-brand-terracotta/20 cursor-pointer"
                />
              </div>
            </div>

            <div>
              <label htmlFor="quick-time" className="font-body text-text-primary text-[12.5px] font-semibold block mb-2">
                Time Slot
              </label>
              <div className="relative">
                <select
                  id="quick-time"
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-accent-dividerLine/30 bg-white/60 text-text-primary text-[13.5px] font-body focus:outline-none focus:border-brand-terracotta focus:ring-1 focus:ring-brand-terracotta/20 cursor-pointer appearance-none"
                >
                  <option value="Morning (8AM – 12PM)">Morning (8AM – 12PM)</option>
                  <option value="Midday (12PM – 3PM)">Midday (12PM – 3PM)</option>
                  <option value="Afternoon (3PM – 6PM)">Afternoon (3PM – 6PM)</option>
                  <option value="Evening (6PM – 9PM)">Evening (6PM – 9PM)</option>
                </select>
                <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-text-muted">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Duration & Party Size Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <div>
              <label htmlFor="quick-duration" className="font-body text-text-primary text-[12.5px] font-semibold block mb-2">
                Duration
              </label>
              <div className="relative">
                <select
                  id="quick-duration"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-accent-dividerLine/30 bg-white/60 text-text-primary text-[13.5px] font-body focus:outline-none focus:border-brand-terracotta focus:ring-1 focus:ring-brand-terracotta/20 cursor-pointer appearance-none"
                >
                  <option value="1 Hour">1 Hour</option>
                  <option value="2 Hours">2 Hours</option>
                  <option value="3 Hours">3 Hours</option>
                  <option value="4 Hours">4 Hours</option>
                </select>
                <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-text-muted">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="quick-party" className="font-body text-text-primary text-[12.5px] font-semibold block mb-2">
                Number of seat
              </label>
              <div className="relative">
                <select
                  id="quick-party"
                  value={partySize}
                  onChange={(e) => setPartySize(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-accent-dividerLine/30 bg-white/60 text-text-primary text-[13.5px] font-body focus:outline-none focus:border-brand-terracotta focus:ring-1 focus:ring-brand-terracotta/20 cursor-pointer appearance-none"
                >
                  <option value="1">1 Person</option>
                  <option value="2">2 People</option>
                  <option value="3">3 People</option>
                  <option value="4">4 People</option>
                  <option value="5">5 People</option>
                  <option value="6">6+ People</option>
                </select>
                <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-text-muted">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <button
            onClick={handleReserve}
            type="button"
            className="w-full text-center bg-brand-cta text-text-onDark rounded-full py-3.5 font-body font-medium text-[14px] tracking-[0.03em] shadow-soft hover:shadow-medium hover:bg-brand-ctaHover active:scale-[0.97] transition-all duration-200 cursor-pointer focus:outline-2 focus:outline-offset-2 focus:outline-brand-cta"
          >
            Reserve My Space →
          </button>
        </motion.div>
      </div>
    </section>
  );
};
