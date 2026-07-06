import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageTransition } from '../components/PageTransition';
import { easingEntrance } from '../motionTokens';

interface AboutPageProps {
  reducedMotion: boolean;
}

const values = [
  {
    icon: (
      <svg className="w-8 h-8 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
      </svg>
    ),
    title: 'Quality First',
    description:
      'We source only the finest single-origin beans from ethical farms across Africa. Each batch is micro-roasted in small quantities to ensure peak freshness and flavour.',
  },
  {
    icon: (
      <svg className="w-8 h-8 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
    title: 'Community',
    description:
      "Flavored is more than a café — it's a gathering place. We host local artists, support neighbourhood events, and believe every conversation is better over a great cup of coffee.",
  },
  {
    icon: (
      <svg className="w-8 h-8 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 3.03v.568c0 .334.148.65.405.864a4.52 4.52 0 010 6.836.75.75 0 01-.405.864v.568c0 .334.148.65.405.864a4.52 4.52 0 010 6.836.75.75 0 01-.405.864v.568M8.25 3.03v.568c0 .334-.148.65-.405.864a4.52 4.52 0 000 6.836c.257.214.405.53.405.864v.568c0 .334-.148.65-.405.864a4.52 4.52 0 000 6.836c.257.214.405.53.405.864v.568" />
      </svg>
    ),
    title: 'Sustainability',
    description:
      'From compostable packaging to energy-efficient roasting, we\'re committed to reducing our footprint. We partner with local recycling initiatives and donate coffee grounds to community gardens.',
  },
];

const AboutPage: React.FC<AboutPageProps> = ({ reducedMotion }) => {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-16 md:py-24" aria-label="About Flavored">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          <motion.div
            initial={reducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: easingEntrance }}
          >
            <span className="font-body text-brand-terracotta text-[11.5px] font-semibold tracking-[0.06em] uppercase mb-4 block">
              Our Story
            </span>
            <h1 className="font-display font-semibold text-text-primary text-[40px] sm:text-[52px] leading-tight tracking-[-0.02em] mb-6">
              Where every sip tells a story
            </h1>
            <p className="font-body text-text-secondary text-[14.5px] leading-relaxed mb-4">
              Flavored started as a dream between friends who believed Tembisa deserved a world-class coffee experience. In 2026, we opened our doors in Birch Acres with a simple mission: to serve outstanding coffee in a space that feels like home.
            </p>
            <p className="font-body text-text-secondary text-[14.5px] leading-relaxed mb-8">
              Today, our baristas are trained to treat every cup as a craft. We work directly with farmers in Ethiopia, Kenya, and Rwanda to bring you beans that are traceable, sustainably grown, and roasted right here in Johannesburg.
            </p>
            <Link
              to="/contact"
              className="bg-brand-cta text-text-onDark rounded-full px-7 py-3.5 font-body font-medium text-[13px] tracking-[0.03em] hover:bg-brand-ctaHover active:scale-[0.97] transition-all duration-200 cursor-pointer shadow-soft inline-block focus:outline-2 focus:outline-offset-2 focus:outline-brand-cta"
            >
              Get in Touch
            </Link>
          </motion.div>

          <motion.div
            initial={reducedMotion ? {} : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: easingEntrance, delay: 0.15 }}
            className="relative"
          >
            <div className="rounded-[32px] overflow-hidden shadow-cardLift border border-brand-coffeeBrown/20">
              <img
                src="/about-lifestyle.png"
                alt="Inside Flavored café — warm ambient lighting, wooden tables, and customers enjoying coffee"
                className="w-full h-[360px] md:h-[440px] object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-brand-caramel text-brand-espresso rounded-2xl px-5 py-3 font-body font-semibold text-[14px] shadow-medium border border-brand-caramel/20">
              Est. 2026
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-16 md:py-24" aria-label="Our values">
        <motion.div
          initial={reducedMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: easingEntrance }}
          className="text-center mb-16"
        >
          <span className="font-body text-brand-terracotta text-[11.5px] font-semibold tracking-[0.06em] uppercase mb-3 block">
            What We Believe
          </span>
          <h2 className="font-display font-semibold text-text-primary text-[28px] sm:text-[36px] leading-tight tracking-[-0.01em]">
            Our Core Values
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((v, idx) => (
            <motion.div
              key={v.title}
              initial={reducedMotion ? {} : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: easingEntrance }}
              className="bg-gradient-to-b from-brand-coffeeBrown to-brand-espresso rounded-[24px] p-8 border border-brand-coffeeBrown/30 shadow-soft hover:shadow-cardLift transition-shadow duration-300 text-center text-text-onDark"
            >
              <div className="w-16 h-16 rounded-full bg-white/10 text-brand-caramel flex items-center justify-center mx-auto mb-6">
                {v.icon}
              </div>
              <h3 className="font-display font-semibold text-text-onDark text-[20px] mb-3">{v.title}</h3>
              <p className="font-body text-text-onDark/85 text-[13.5px] leading-relaxed">{v.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team / Promise */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-16 md:py-24" aria-label="Our promise">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={reducedMotion ? {} : { opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: easingEntrance }}
            className="rounded-[32px] overflow-hidden shadow-cardLift border border-brand-coffeeBrown/20"
          >
            <img
              src="https://images.unsplash.com/photo-1498804103079-a6351b050096?w=800&q=80"
              alt="Flavored barista carefully pouring steamed milk to create beautiful latte art"
              className="w-full h-[360px] object-cover"
              loading="lazy"
            />
          </motion.div>

          <motion.div
            initial={reducedMotion ? {} : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: easingEntrance }}
          >
            <h2 className="font-display font-semibold text-text-primary text-[28px] sm:text-[34px] leading-tight tracking-[-0.01em] mb-6">
              Meet the hands behind your cup
            </h2>
            <p className="font-body text-text-secondary text-[14.5px] leading-relaxed mb-4">
              Our team of passionate baristas doesn't just make coffee — they create moments. Each member has been trained in speciality extraction techniques, milk texturing, and flavour profiling to ensure your drink is perfect every time.
            </p>
            <p className="font-body text-text-secondary text-[14.5px] leading-relaxed mb-8">
              From the warm greeting at the door to the last sip of your flat white, we pour heart into every detail. That's the Flavored promise.
            </p>
            <Link
              to="/booking"
              className="bg-brand-cta text-text-onDark rounded-full px-7 py-3.5 font-body font-medium text-[13px] tracking-[0.03em] hover:bg-brand-ctaHover active:scale-[0.97] transition-all duration-200 cursor-pointer shadow-soft inline-block focus:outline-2 focus:outline-offset-2 focus:outline-brand-cta"
            >
              Visit Us
            </Link>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
};

export default AboutPage;
