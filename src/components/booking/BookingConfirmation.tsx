import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { formatTime } from '../../config/bookingConfig';
import { easingEntrance } from '../../motionTokens';

interface BookingConfirmationProps {
  service: string;
  date: Date;
  time: string;
  name: string;
  email: string;
  phone: string;
  partySize: string;
  onBookAnother: () => void;
  reducedMotion: boolean;
}

export const BookingConfirmation: React.FC<BookingConfirmationProps> = ({
  service,
  date,
  time,
  name,
  email,
  phone,
  partySize,
  onBookAnother,
  reducedMotion,
}) => {
  const [basket, setBasket] = useState<any[]>([]);

  const dateStr = date.toLocaleDateString('en-ZA', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const timeStr = formatTime(time);

  useEffect(() => {
    // Scroll smoothly to top on mount
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const currentBooking = {
      id: Math.random().toString(36).substring(2, 9),
      service,
      dateStr,
      timeStr,
      name,
      email,
      phone,
      partySize,
    };

    const saved = localStorage.getItem('flavored_bookings_basket');
    const list = saved ? JSON.parse(saved) : [];

    // Prevent adding duplicate entries of the current booking
    const exists = list.find((b: any) =>
      b.service === currentBooking.service &&
      b.dateStr === currentBooking.dateStr &&
      b.timeStr === currentBooking.timeStr &&
      b.name === currentBooking.name
    );

    if (!exists) {
      const updatedList = [...list, currentBooking];
      localStorage.setItem('flavored_bookings_basket', JSON.stringify(updatedList));
      setBasket(updatedList);
    } else {
      setBasket(list);
    }
  }, [service, dateStr, timeStr, name, email, phone, partySize]);

  const handleRemoveBooking = (idx: number) => {
    const updated = basket.filter((_, i) => i !== idx);
    localStorage.setItem('flavored_bookings_basket', JSON.stringify(updated));
    setBasket(updated);
  };

  const handleBookAnotherClick = () => {
    onBookAnother();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Compile all bookings in the basket for WhatsApp message
  const generateWhatsAppLink = () => {
    if (basket.length === 0) return '#';
    let message = `Hello, I would like to make the following reservations at Flavored Cafe:\n\n`;
    basket.forEach((bk, idx) => {
      message += `${idx + 1}. *${bk.service}*\n   Date: ${bk.dateStr}\n   Time: ${bk.timeStr}\n   Guests: ${bk.partySize} ${parseInt(bk.partySize) === 1 ? 'guest' : 'guests'}\n   Contact: ${bk.name} (${bk.phone})\n\n`;
    });
    return `https://wa.me/27652421927?text=${encodeURIComponent(message)}`;
  };

  return (
    <motion.div
      initial={reducedMotion ? {} : { opacity: 0, scale: 0.92, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, ease: easingEntrance }}
      className="max-w-[560px] mx-auto"
    >
      <div className="bg-surface-card rounded-[32px] p-8 md:p-10 shadow-cardLift border border-accent-dividerLine/15 text-center">
        {/* Success Icon */}
        <motion.div
          initial={reducedMotion ? {} : { scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.2 }}
          className="w-20 h-20 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-6"
        >
          <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </motion.div>

        <h2 className="font-display font-semibold text-text-primary text-[28px] mb-2">Booking Confirmed!</h2>
        <p className="font-body text-text-secondary text-[14px] mb-8">
          Your reservation has been received. Here's a summary of all your bookings:
        </p>

        {/* Booking Summary List (Booking Basket) */}
        <div className="space-y-4 mb-8 text-left max-h-[350px] overflow-y-auto pr-1">
          {basket.length === 0 ? (
            <p className="font-body text-text-muted text-center py-6">No reservations in your basket.</p>
          ) : (
            basket.map((bk, idx) => (
              <div key={bk.id || idx} className="bg-background-baseAlt/30 rounded-[20px] p-5 border border-accent-dividerLine/10 relative">
                <button
                  onClick={() => handleRemoveBooking(idx)}
                  className="absolute top-4 right-4 text-text-muted hover:text-brand-cta text-[11px] underline cursor-pointer"
                  aria-label="Remove reservation"
                >
                  Remove
                </button>
                <div className="flex flex-col gap-2 font-body text-[13px] pr-12">
                  <div>
                    <span className="font-semibold text-brand-terracotta text-[11.5px] uppercase block mb-1">Reservation #{idx + 1}</span>
                    <span className="font-semibold text-[14.5px] text-text-primary">{bk.service}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 text-text-secondary">
                    <div><span className="font-medium text-text-primary">Date:</span> {bk.dateStr}</div>
                    <div><span className="font-medium text-text-primary">Time:</span> {bk.timeStr}</div>
                    <div className="col-span-2"><span className="font-medium text-text-primary">Party Size:</span> {bk.partySize} {parseInt(bk.partySize) === 1 ? 'guest' : 'guests'}</div>
                    <div className="col-span-2"><span className="font-medium text-text-primary">For:</span> {bk.name} ({bk.phone})</div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3">
          <a
            href={generateWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              // Clear basket on successful send to WhatsApp
              setTimeout(() => {
                localStorage.removeItem('flavored_bookings_basket');
                setBasket([]);
              }, 1000);
            }}
            className="w-full bg-[#25D366] text-white rounded-full py-3.5 font-body font-medium text-[14px] tracking-[0.03em] shadow-soft hover:bg-[#20BD5A] active:scale-[0.97] transition-all duration-200 cursor-pointer flex items-center justify-center gap-2.5 focus:outline-2 focus:outline-offset-2 focus:outline-[#25D366]"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Send all reservations via WhatsApp
          </a>

          <button
            onClick={handleBookAnotherClick}
            className="w-full bg-surface-card text-text-primary border border-accent-dividerLine/30 rounded-full py-3.5 font-body font-medium text-[14px] tracking-[0.03em] hover:bg-accent-iconCircleBg active:scale-[0.97] transition-all duration-200 cursor-pointer shadow-soft focus:outline-2 focus:outline-offset-2 focus:outline-brand-coffeeBrown"
          >
            Book Another
          </button>
        </div>
      </div>
    </motion.div>
  );
};
