import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { easingEntrance } from '../motionTokens';

interface CommunitySectionProps {
  reducedMotion?: boolean;
}

const communityEvents = [
  {
    name: 'Velvet Chaos Latte',
    time: 'Daily...8:00am',
    reservations: '30+',
    reviews: '50+',
    members: '30+',
    color: 'bg-brand-caramel',
  },
  {
    name: 'Silent Writing Evenings',
    time: 'Tuesdays...5pm',
    reservations: '47+',
    reviews: '100+',
    members: '59+',
    color: 'bg-brand-terracotta',
  },
  {
    name: 'Sunday Acoustic Sessions',
    time: 'Sundays...10am',
    reservations: '25+',
    reviews: '80+',
    members: '40+',
    color: 'bg-brand-coffeeBrown',
  },
];

const communityMembers = [
  {
    name: 'Chris Williams',
    role: 'Poet, sits by the window. Published her first chapbook here.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
  },
  {
    name: 'Tsega Janice',
    role: 'Café regular since day one. Started a startup from the long table.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
  },
  {
    name: 'Tony Brown',
    role: 'Novelist. Always sketching in his corner booth.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
  },
  {
    name: 'Lucy Ndaba',
    role: 'Café regular and die-hard, started a startup from the long table.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
  },
];

const testimonials = [
  {
    name: 'T. Akande',
    role: 'Novelist',
    quote: '"Flavored isn\'t just a café — it\'s a sanctuary for thoughts. My novel was born over their espresso."',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
  },
  {
    name: 'Lindiwe M.',
    role: 'Designer',
    quote: '"The vibe here is unmatched. I come for the coffee, I stay for the creative energy that fills every corner."',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
  },
  {
    name: 'Sam Okafor',
    role: 'Entrepreneur',
    quote: '"I\'ve launched two businesses from that long table by the window. Flavored is where ideas become real."',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
  },
  {
    name: 'Khanyi D.',
    role: 'Freelance Writer',
    quote: '"Every cup tells a story here. The espresso manifesto changed how I think about mornings."',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
  },
];

export const CommunitySection: React.FC<CommunitySectionProps> = ({ reducedMotion = false }) => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Auto-advance testimonials every 4.5s
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* Community Events */}
      <section
        id="community"
        className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-16 md:py-24"
        aria-label="Our community"
      >
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: easingEntrance }}
          className="mb-10"
        >
          <h2 className="font-display font-semibold text-brand-terracotta text-[32px] sm:text-[38px] leading-tight tracking-[-0.01em]">
            The Community
          </h2>
          <p className="font-body text-text-secondary text-[14px] mt-2">
            Meet the Flavored Circle
          </p>
        </motion.div>

        {/* Event Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {communityEvents.map((event, idx) => (
            <motion.div
              key={event.name}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
              whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: easingEntrance }}
              className="bg-surface-card rounded-[20px] border border-accent-dividerLine/15 shadow-soft hover:shadow-medium transition-shadow duration-300 overflow-hidden"
            >
              {/* Stats bar */}
              <div className={`flex items-center gap-3 px-4 py-2.5 text-[11px] font-body font-medium text-text-onDark ${event.color}`}>
                <span className="flex items-center gap-1">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
                  {event.time}
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M4 4h16v16H4z" /></svg>
                  {event.reservations} Reservation
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M9 12l2 2 4-4" /><circle cx="12" cy="12" r="10" /></svg>
                  {event.reviews} Reviews
                </span>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-display font-semibold text-text-primary text-[18px] leading-tight mb-3">
                  {event.name}
                </h3>
                <div className="flex items-center gap-2 mb-4">
                  <span className="font-body text-text-secondary text-[12.5px]">
                    Over {event.members} Members
                  </span>
                  <div className="flex -space-x-2">
                    {[0, 1, 2].map((i) => (
                      <div key={i} className="w-6 h-6 rounded-full bg-accent-iconCircleBg border-2 border-surface-card overflow-hidden">
                        <img
                          src={communityMembers[i]?.image}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <Link to="/community" className="font-body text-brand-cta text-[12.5px] font-semibold hover:text-brand-ctaHover transition-colors cursor-pointer">
                  Meet the Circle →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Community Members Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {communityMembers.map((member, idx) => (
            <motion.div
              key={member.name}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.95 }}
              whileInView={reducedMotion ? {} : { opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: idx * 0.08, ease: easingEntrance }}
            >
              <Link
                to="/community"
                className="bg-surface-card rounded-[16px] p-4 border border-accent-dividerLine/15 shadow-soft flex items-start gap-3 hover:shadow-medium hover:border-brand-coffeeBrown/30 transition-all duration-300 block"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                />
                <div className="min-w-0">
                  <h4 className="font-body font-semibold text-brand-terracotta text-[12.5px] truncate">
                    {member.name}
                  </h4>
                  <p className="font-body text-text-secondary text-[11px] leading-snug mt-0.5 line-clamp-2">
                    {member.role}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials — Voices from the Grind */}
      <section
        id="testimonials"
        className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-16 md:py-24"
        aria-label="Customer testimonials"
      >
        <div className="bg-brand-espresso rounded-[28px] sm:rounded-[36px] p-8 sm:p-12 shadow-medium overflow-hidden relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_80%,rgba(198,146,63,0.12),transparent_60%)] pointer-events-none" />

          <div className="relative z-10">
            <h2 className="font-display font-semibold text-brand-caramel text-[28px] sm:text-[34px] leading-tight tracking-[-0.01em] mb-1">
              Voices from the Grind.
            </h2>
            <p className="font-body text-text-onDark/60 text-[13px] mb-8">
              Testimonials from Creatives
            </p>

            {/* Sliding Testimonial Viewport (Translates right to left) */}
            <div className="relative overflow-hidden w-full mb-8">
              <div
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${activeTestimonial * 100}%)` }}
              >
                {testimonials.map((t) => (
                  <div key={t.name} className="w-full shrink-0 flex-grow px-2 md:px-6">
                    <div className="bg-brand-coffeeBrown/40 backdrop-blur-sm rounded-[24px] p-6 sm:p-8 border border-brand-coffeeBrown/30 max-w-[800px] mx-auto flex flex-col sm:flex-row items-center gap-6">
                      <img
                        src={t.image}
                        alt={t.name}
                        className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-brand-caramel/40 shrink-0"
                      />
                      <div className="text-center sm:text-left flex-grow">
                        <p className="font-body text-text-onDark/95 text-[14px] sm:text-[16px] leading-relaxed italic mb-4">
                          {t.quote}
                        </p>
                        <div>
                          <h4 className="font-body font-semibold text-text-onDark text-[14.5px]">
                            {t.name}
                          </h4>
                          <span className="font-body text-brand-caramel text-[12px] uppercase tracking-wider font-semibold">
                            {t.role}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dot indicators */}
            <div className="flex justify-center gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    activeTestimonial === idx
                      ? 'bg-brand-caramel w-6'
                      : 'bg-text-onDark/30 hover:bg-text-onDark/50'
                  }`}
                  aria-label={`View testimonial ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
