import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { easingEntrance } from '../motionTokens';

interface HeroProps {
  reducedMotion?: boolean;
}

export const Hero: React.FC<HeroProps> = ({ reducedMotion = false }) => {
  const avatarImages = [
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80',
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=80',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=80',
  ];

  return (
    <section
      id="hero"
      className="relative w-full min-h-[85vh] max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-12 md:py-20 flex flex-col justify-center items-center overflow-hidden"
      aria-label="Hero — Welcome to Flavored"
    >
      {/* Background Image Container */}
      <div className="absolute inset-0 w-full h-full -z-10 rounded-[32px] overflow-hidden">
        <img
          src="/hero-coffee-scene.png"
          alt="Warm boutique coffee-shop setting with French press and steaming cup"
          className="w-full h-full object-cover object-center filter brightness-[0.88]"
        />
        {/* Soft dark-overlay gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-espresso/70 via-brand-espresso/35 to-transparent max-md:bg-brand-espresso/50" />
      </div>

      {/* Main Container */}
      <div className="w-full flex flex-col md:flex-row items-center justify-between gap-10 relative z-10">
        {/* Left Side: Glass Card containing the copy */}
        <motion.div
          initial={reducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: easingEntrance }}
          className="w-full md:max-w-[480px] bg-white/10 backdrop-blur-md rounded-[32px] border border-white/20 p-8 sm:p-10 shadow-medium flex flex-col items-start text-left text-text-onDark"
        >
          <span className="font-body text-brand-caramel text-[11.5px] font-semibold tracking-[0.08em] uppercase mb-3">
            Welcome to
          </span>

          <h1 className="font-display font-semibold text-[44px] sm:text-[56px] leading-[1.1] tracking-[-0.01em] text-text-onDark mb-4">
            Flavored Cafe
          </h1>

          <p className="font-body text-brand-caramel text-[15.5px] font-medium italic tracking-wide mb-6">
            Brewed for the Bold.
          </p>

          <p className="font-body text-text-onDark/85 text-[14px] leading-relaxed mb-8">
            Experience the sensory richness of expertly extracted single-origin roasts, crafted by baristas who elevate espresso to an art form.
          </p>

          <div className="flex flex-wrap items-center gap-6 w-full">
            <Link
              to="/booking"
              className="bg-brand-cta text-text-onDark rounded-full px-8 py-3.5 font-body font-medium text-[13.5px] tracking-[0.03em] shadow-soft hover:shadow-medium hover:bg-brand-ctaHover active:scale-[0.97] transition-all duration-200 cursor-pointer inline-flex items-center gap-2"
            >
              Book Your Spot
            </Link>

            {/* Trust Indicator / Users Redirect Link */}
            <Link
              to="/community"
              className="flex flex-col items-start gap-1 group/trust cursor-pointer hover:opacity-95 transition-opacity"
              aria-label="View our community members"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <span className="text-[12px] font-semibold font-body text-text-onDark/90 group-hover/trust:text-brand-caramel transition-colors">
                Over 100+
              </span>
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {avatarImages.map((avatar, idx) => (
                    <img
                      key={idx}
                      src={avatar}
                      alt=""
                      className="w-6 h-6 rounded-full object-cover border border-brand-espresso group-hover/trust:border-brand-caramel transition-colors"
                    />
                  ))}
                </div>
                <span className="text-[10px] text-text-onDark/70 font-body tracking-wider uppercase font-medium group-hover/trust:text-text-onDark transition-colors">
                  returning customers
                </span>
              </div>
            </Link>
          </div>
        </motion.div>

        {/* Right Side: Spacer / Decorative micro-animation area if desired */}
        <div className="hidden md:block w-1/2 relative h-[300px]">
          {/* Subtle steam animations overlaying where the cup would be in the background */}
          {!reducedMotion && (
            <div className="absolute bottom-[20%] right-[30%] w-24 h-32 pointer-events-none flex justify-center gap-3">
              <svg className="w-4 h-full text-white/35" viewBox="0 0 20 100">
                <path
                  d="M 10,80 Q 5,60 15,40 T 10,0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className="animate-steam-path"
                  style={{ animationDelay: '0s' }}
                />
              </svg>
              <svg className="w-4 h-full text-white/30" viewBox="0 0 20 100">
                <path
                  d="M 10,80 Q 15,65 5,45 T 10,5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  className="animate-steam-path"
                  style={{ animationDelay: '1.2s' }}
                />
              </svg>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
