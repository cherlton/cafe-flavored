import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { CAFE_INFO } from '../config/bookingConfig';

interface FooterProps {
  reducedMotion?: boolean;
}

export const Footer: React.FC<FooterProps> = ({ reducedMotion = false }) => {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reducedMotion ? 0 : 0.1,
      },
    },
  };

  const columnVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  const quickLinks = [
    { to: '/menu', label: 'Menu' },
    { to: '/about', label: 'Our Story' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/booking', label: 'Reservations' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <footer
      id="footer"
      className="w-full bg-brand-espresso text-text-onDark border-t border-brand-coffeeBrown/40 pt-16 pb-12 overflow-hidden relative"
      role="contentinfo"
    >
      {/* Background Soft Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(198,146,63,0.1),transparent_50%)] pointer-events-none" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 relative z-10"
      >
        {/* Column 1: Logo and Brand */}
        <motion.div variants={columnVariants} className="text-left flex flex-col gap-4">
          <Link to="/" className="flex items-center gap-2.5 select-none group">
            <svg className="w-7 h-7 text-brand-caramel fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3" />
            </svg>
            <span className="font-display font-semibold text-lg tracking-tight text-text-onDark group-hover:text-brand-caramel transition-colors duration-200">
              Flavored
            </span>
          </Link>
          <p className="font-body text-text-onDark/75 text-[13.5px] leading-relaxed max-w-[220px]">
            A premium artisanal café sanctuary in Birch Acres, Tembisa — celebrating warmth, community, and expertly crafted coffee.
          </p>
        </motion.div>

        {/* Column 2: Quick Links */}
        <motion.div variants={columnVariants} className="text-left flex flex-col gap-4">
          <h4 className="font-body text-[11.5px] font-semibold tracking-[0.08em] uppercase text-brand-caramel">
            Quick Links
          </h4>
          <ul className="flex flex-col gap-2.5">
            {quickLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="font-body text-text-onDark/75 hover:text-brand-caramel text-[13.5px] transition-colors duration-200 focus:outline-2 focus:outline-offset-2 focus:outline-brand-caramel rounded"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Column 3: Hours */}
        <motion.div variants={columnVariants} className="text-left flex flex-col gap-4">
          <h4 className="font-body text-[11.5px] font-semibold tracking-[0.08em] uppercase text-brand-caramel">
            Opening Hours
          </h4>
          <div className="flex flex-col gap-2.5 font-body text-text-onDark/75 text-[13.5px] leading-relaxed">
            <div>
              <span className="font-medium text-text-onDark block">Weekdays</span>
              7:00 AM — 6:00 PM
            </div>
            <div>
              <span className="font-medium text-text-onDark block">Weekends</span>
              8:00 AM — 7:00 PM
            </div>
          </div>
        </motion.div>

        {/* Column 4: Contact */}
        <motion.div variants={columnVariants} className="text-left flex flex-col gap-4">
          <h4 className="font-body text-[11.5px] font-semibold tracking-[0.08em] uppercase text-brand-caramel">
            Get in Touch
          </h4>
          <address className="not-italic font-body text-text-onDark/75 text-[13.5px] leading-relaxed flex flex-col gap-2.5">
            <div>
              <span className="font-medium text-text-onDark block">Birch Acres</span>
              {CAFE_INFO.address}
            </div>
            <a
              href={`tel:${CAFE_INFO.phoneRaw}`}
              className="text-brand-caramel hover:text-text-onDark transition-colors duration-200 flex items-center gap-2 focus:outline-2 focus:outline-offset-2 focus:outline-brand-caramel rounded"
              aria-label="Call Flavored café"
            >
              <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              {CAFE_INFO.phone}
            </a>
            <a
              href={`https://wa.me/${CAFE_INFO.phoneRaw.replace('+', '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-caramel hover:text-text-onDark transition-colors duration-200 flex items-center gap-2 focus:outline-2 focus:outline-offset-2 focus:outline-brand-caramel rounded"
              aria-label="Message Flavored café on WhatsApp"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp
            </a>
            <a
              href={`mailto:${CAFE_INFO.email}`}
              className="text-brand-caramel hover:text-text-onDark underline transition-colors duration-200 focus:outline-2 focus:outline-offset-2 focus:outline-brand-caramel rounded"
            >
              {CAFE_INFO.email}
            </a>
          </address>
        </motion.div>
      </motion.div>

      {/* Copyright row */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 mt-16 pt-8 border-t border-brand-coffeeBrown/30 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10">
        <span className="font-body text-text-onDark/60 text-[12px]">
          &copy; {new Date().getFullYear()} Flavored Coffee. All rights reserved.
        </span>
        <span className="font-body text-text-onDark/60 text-[12px] flex gap-4">
          <Link to="/contact" className="hover:text-brand-caramel transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-brand-caramel rounded">Privacy Policy</Link>
          <Link to="/contact" className="hover:text-brand-caramel transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-brand-caramel rounded">Terms of Service</Link>
        </span>
      </div>
    </footer>
  );
};
