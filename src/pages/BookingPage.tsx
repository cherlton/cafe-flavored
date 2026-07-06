import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageTransition } from '../components/PageTransition';
import { BookingCalendar } from '../components/booking/BookingCalendar';
import { TimeSlots } from '../components/booking/TimeSlots';
import { BookingForm } from '../components/booking/BookingForm';
import { BookingConfirmation } from '../components/booking/BookingConfirmation';
import { SERVICES } from '../config/bookingConfig';
import { easingEntrance } from '../motionTokens';

interface BookingPageProps {
  reducedMotion: boolean;
}

type BookingStep = 'service' | 'datetime' | 'details' | 'confirmed';

interface BookingData {
  service: string;
  date: Date | null;
  time: string | null;
  name: string;
  email: string;
  phone: string;
  partySize: string;
}

const STEP_LABELS = ['Service', 'Date & Time', 'Details', 'Confirmed'];

const BookingPage: React.FC<BookingPageProps> = ({ reducedMotion }) => {
  const location = useLocation();
  const [step, setStep] = useState<BookingStep>('service');
  const [booking, setBooking] = useState<BookingData>({
    service: '',
    date: null,
    time: null,
    name: '',
    email: '',
    phone: '',
    partySize: '2',
  });
  const [submitting, setSubmitting] = useState(false);

  // Check if quickBooking is passed in router location state
  useEffect(() => {
    if (location.state && (location.state as any).quickBooking) {
      const qb = (location.state as any).quickBooking;
      setBooking({
        service: qb.seatType || 'Table Reservation',
        date: qb.date ? new Date(qb.date) : new Date(),
        time: qb.timeSlot || 'Morning (8AM – 12PM)',
        name: '',
        email: '',
        phone: '',
        partySize: qb.partySize || '2',
      });
      setStep('details');
      
      // Clean up the location state so refreshing does not trigger it again
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const currentStepIndex = (['service', 'datetime', 'details', 'confirmed'] as BookingStep[]).indexOf(step);

  const handleServiceSelect = (serviceId: string) => {
    const svc = SERVICES.find((s) => s.id === serviceId);
    if (svc) {
      setBooking((b) => ({ ...b, service: svc.name }));
      setStep('datetime');
    }
  };

  const handleDateSelect = (date: Date) => {
    setBooking((b) => ({ ...b, date, time: null }));
  };

  const handleTimeSelect = (time: string) => {
    setBooking((b) => ({ ...b, time }));
  };

  const handleDetailsSubmit = async (data: { name: string; email: string; phone: string; partySize: string }) => {
    setBooking((b) => ({ ...b, ...data }));
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    setStep('confirmed');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookAnother = () => {
    setBooking({ service: '', date: null, time: null, name: '', email: '', phone: '', partySize: '2' });
    setStep('service');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const canProceedToDetails = booking.date && booking.time;

  return (
    <PageTransition>
      <section
        className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-16 md:py-24"
        aria-label="Book a table"
      >
        {/* Header */}
        <motion.div
          initial={reducedMotion ? {} : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: easingEntrance }}
          className="text-center mb-12"
        >
          <span className="font-body text-brand-terracotta text-[11.5px] font-semibold tracking-[0.06em] uppercase mb-3 block">
            Reservations
          </span>
          <h1 className="font-display font-semibold text-text-primary text-[40px] sm:text-[52px] leading-tight tracking-[-0.02em] mb-4">
            Book Your Visit
          </h1>
          <p className="font-body text-text-secondary text-[14.5px] leading-relaxed max-w-[520px] mx-auto">
            Choose a service, pick your preferred date and time, and we'll have everything ready for you.
          </p>
        </motion.div>

        {/* Step Indicator */}
        <div className="max-w-[600px] mx-auto mb-12" aria-label="Booking progress">
          <div className="flex items-center justify-between relative">
            {/* Line */}
            <div className="absolute top-5 left-0 right-0 h-[2px] bg-accent-dividerLine/30" />
            <div
              className="absolute top-5 left-0 h-[2px] bg-brand-coffeeBrown transition-all duration-500"
              style={{ width: `${(currentStepIndex / (STEP_LABELS.length - 1)) * 100}%` }}
            />

            {STEP_LABELS.map((label, idx) => (
              <div key={label} className="relative flex flex-col items-center z-10">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-body font-semibold text-[13px] transition-all duration-300 ${
                    idx <= currentStepIndex
                      ? 'bg-brand-coffeeBrown text-text-onDark shadow-soft'
                      : 'bg-surface-card text-text-muted border border-accent-dividerLine/30'
                  }`}
                >
                  {idx < currentStepIndex ? (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    idx + 1
                  )}
                </div>
                <span className={`mt-2 font-body text-[11px] font-medium tracking-wide ${
                  idx <= currentStepIndex ? 'text-text-primary' : 'text-text-muted'
                }`}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}

        {/* Step 1: Service Selection */}
        {step === 'service' && (
          <motion.div
            initial={reducedMotion ? {} : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: easingEntrance }}
            className="max-w-[800px] mx-auto"
          >
            <h2 className="font-display font-semibold text-text-primary text-[22px] mb-6 text-center">
              What would you like to book?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {SERVICES.map((svc, idx) => (
                <motion.button
                  key={svc.id}
                  initial={reducedMotion ? {} : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.08, ease: easingEntrance }}
                  onClick={() => handleServiceSelect(svc.id)}
                  className="group bg-surface-card rounded-[24px] p-6 border border-accent-dividerLine/15 shadow-soft hover:shadow-cardLift hover:border-brand-coffeeBrown/30 transition-all duration-300 cursor-pointer text-left focus:outline-2 focus:outline-offset-2 focus:outline-brand-coffeeBrown active:scale-[0.97]"
                >
                  <div className="w-12 h-12 rounded-full bg-accent-iconCircleBg text-brand-coffeeBrown flex items-center justify-center mb-4 group-hover:bg-brand-coffeeBrown group-hover:text-text-onDark transition-colors duration-300">
                    <svg className="w-6 h-6 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                    </svg>
                  </div>
                  <h3 className="font-display font-semibold text-text-primary text-[17px] mb-2">{svc.name}</h3>
                  <p className="font-body text-text-secondary text-[13px] leading-relaxed mb-3">{svc.description}</p>
                  <span className="font-body text-brand-terracotta text-[12px] font-semibold">{svc.duration}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Step 2: Date & Time */}
        {step === 'datetime' && (
          <motion.div
            initial={reducedMotion ? {} : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: easingEntrance }}
            className="max-w-[900px] mx-auto"
          >
            <div className="flex items-center gap-3 mb-6">
              <button
                onClick={() => setStep('service')}
                className="w-9 h-9 rounded-full bg-accent-iconCircleBg text-brand-espresso flex items-center justify-center hover:bg-accent-dividerLine/50 active:scale-95 transition-all duration-200 cursor-pointer focus:outline-2 focus:outline-offset-2 focus:outline-brand-coffeeBrown"
                aria-label="Go back to service selection"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <h2 className="font-display font-semibold text-text-primary text-[22px]">
                Choose Date & Time
              </h2>
            </div>

            <p className="font-body text-text-muted text-[13px] mb-6">
              Booking: <span className="text-text-primary font-medium">{booking.service}</span>
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <BookingCalendar
                selectedDate={booking.date}
                onSelectDate={handleDateSelect}
                reducedMotion={reducedMotion}
              />
              <TimeSlots
                selectedDate={booking.date}
                selectedTime={booking.time}
                onSelectTime={handleTimeSelect}
                reducedMotion={reducedMotion}
              />
            </div>

            {/* Continue button */}
            <div className="mt-8 text-center">
              <button
                onClick={() => canProceedToDetails && setStep('details')}
                disabled={!canProceedToDetails}
                className="bg-brand-cta text-text-onDark rounded-full px-8 py-3.5 font-body font-medium text-[14px] tracking-[0.03em] shadow-soft hover:shadow-medium hover:bg-brand-ctaHover active:scale-[0.97] transition-all duration-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-brand-cta focus:outline-2 focus:outline-offset-2 focus:outline-brand-coffeeBrown"
              >
                Continue to Details
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Details */}
        {step === 'details' && (
          <motion.div
            initial={reducedMotion ? {} : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: easingEntrance }}
            className="max-w-[560px] mx-auto"
          >
            <div className="flex items-center gap-3 mb-6">
              <button
                onClick={() => setStep('datetime')}
                className="w-9 h-9 rounded-full bg-accent-iconCircleBg text-brand-espresso flex items-center justify-center hover:bg-accent-dividerLine/50 active:scale-95 transition-all duration-200 cursor-pointer focus:outline-2 focus:outline-offset-2 focus:outline-brand-coffeeBrown"
                aria-label="Go back to date and time selection"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <h2 className="font-display font-semibold text-text-primary text-[22px]">
                Your Details
              </h2>
            </div>

            <p className="font-body text-text-muted text-[13px] mb-6">
              <span className="text-text-primary font-medium">{booking.service}</span>
              {booking.date && (
                <span>
                  {' '}· {booking.date.toLocaleDateString('en-ZA', { weekday: 'short', day: 'numeric', month: 'short' })}
                </span>
              )}
              {booking.time && <span> · {booking.time}</span>}
            </p>

            <BookingForm
              onSubmit={handleDetailsSubmit}
              submitting={submitting}
            />
          </motion.div>
        )}

        {/* Step 4: Confirmation */}
        {step === 'confirmed' && booking.date && booking.time && (
          <BookingConfirmation
            service={booking.service}
            date={booking.date}
            time={booking.time}
            name={booking.name}
            email={booking.email}
            phone={booking.phone}
            partySize={booking.partySize}
            onBookAnother={handleBookAnother}
            reducedMotion={reducedMotion}
          />
        )}
      </section>
    </PageTransition>
  );
};

export default BookingPage;
