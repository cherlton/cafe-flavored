import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { easingEntrance } from '../motionTokens';

interface ReservationBannerProps {
  reducedMotion?: boolean;
}

export const ReservationBanner: React.FC<ReservationBannerProps> = ({ reducedMotion = false }) => {
  return (
    <section
      id="reservations"
      className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-16 md:py-24 overflow-hidden"
      aria-label="Reserve a table"
    >
      <motion.div
        initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: easingEntrance }}
        className="w-full bg-brand-espresso text-text-onDark rounded-[32px] sm:rounded-[48px] px-8 py-16 sm:py-20 lg:py-24 text-center relative overflow-hidden shadow-medium border border-brand-coffeeBrown"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(110,46,30,0.25),transparent_60%)] pointer-events-none z-0" />

        <div className="relative z-10 max-w-[620px] mx-auto flex flex-col items-center gap-6">
          <span className="font-body text-brand-caramel text-[11px] font-semibold tracking-[0.06em] uppercase">
            Reservations
          </span>

          <h2 className="font-display font-semibold text-text-onDark text-[32px] sm:text-[42px] leading-tight tracking-[-0.01em]">
            Want to Reserve a Table?
          </h2>

          <p className="font-body text-text-onDark/75 text-[14.5px] leading-relaxed max-w-[480px] mb-4">
            Whether it's a quiet morning coffee, a catch-up with friends, or a private tasting experience — we'd love to have you. Reserve your spot and let us take care of the rest.
          </p>

          <Link
            to="/booking"
            className={`bg-brand-cta text-text-onDark rounded-full px-8 py-3.5 font-body font-medium text-[13.5px] tracking-[0.03em] hover:bg-brand-ctaHover active:scale-[0.97] transition-all duration-200 cursor-pointer focus:outline-2 focus:outline-offset-2 focus:outline-brand-caramel ${
              reducedMotion ? 'shadow-soft' : 'animate-pulse-glow shadow-soft'
            }`}
          >
            Book a Table
          </Link>
        </div>
      </motion.div>
    </section>
  );
};
