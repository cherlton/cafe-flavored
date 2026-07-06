import React from 'react';
import { motion } from 'framer-motion';
import { easingEntrance } from '../motionTokens';

interface ValuePillarsProps {
  reducedMotion?: boolean;
}

const pillars = [
  {
    title: 'A Space to Think',
    subtitle: 'Not just Wi-Fi and coffee — we offer mental room to roam.',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80',
  },
  {
    title: 'We Serve Courage by the Cup',
    subtitle: 'Fuel for the Mind, Not Just The Body.',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80',
  },
  {
    title: "It's a Creative Network",
    subtitle: 'Where strangers become collaborators.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80',
  },
];

export const ValuePillars: React.FC<ValuePillarsProps> = ({ reducedMotion = false }) => {
  return (
    <section
      id="value-pillars"
      className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-10 md:py-16"
      aria-label="Our values"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {pillars.map((pillar, idx) => (
          <motion.div
            key={pillar.title}
            initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.5,
              ease: easingEntrance,
              delay: reducedMotion ? 0 : idx * 0.12,
            }}
            className="group relative rounded-[20px] overflow-hidden h-[180px] md:h-[200px] cursor-default shadow-medium hover:shadow-cardLift transition-shadow duration-300"
          >
            {/* Background image */}
            <img
              src={pillar.image}
              alt=""
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              aria-hidden="true"
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-espresso/85 via-brand-espresso/50 to-brand-espresso/20" />

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col justify-end p-6">
              <h3 className="font-display font-semibold text-text-onDark text-[18px] sm:text-[20px] leading-tight mb-1.5">
                {pillar.title}
              </h3>
              <p className="font-body text-text-onDark/75 text-[12.5px] leading-relaxed">
                {pillar.subtitle}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
