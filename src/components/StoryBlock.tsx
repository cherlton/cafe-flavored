import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { easingEntrance } from '../motionTokens';

interface StoryBlockProps {
  reducedMotion?: boolean;
}

export const StoryBlock: React.FC<StoryBlockProps> = ({ reducedMotion = false }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const photoY = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const leafY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section
      ref={containerRef}
      id="our-story"
      className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-16 md:py-24 flex flex-col md:flex-row items-center justify-between gap-16 relative overflow-hidden"
      aria-label="Our story"
    >
      {/* Background Soft Glow */}
      <div className="absolute w-[300px] h-[300px] bg-brand-espresso/5 rounded-full blur-[65px] top-1/2 left-1/4 -z-10" />

      {/* Left Column: Cozy Vibe Branding */}
      <div className="w-full md:w-1/2 text-left z-20">
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, ease: easingEntrance }}
        >
          <h2 className="font-display font-semibold text-text-primary text-[32px] sm:text-[38px] leading-tight tracking-[-0.01em] mb-2">
            About the Vibe
          </h2>
          <span className="font-body text-brand-terracotta text-[12px] font-semibold tracking-[0.04em] uppercase block mb-6">
            Cozy Chaos, Curated ☕ 🏠 📖
          </span>
        </motion.div>

        <motion.p
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.1, ease: easingEntrance }}
          className="font-body text-text-secondary text-[14px] leading-relaxed mb-6 max-w-[460px]"
        >
          Mindfulness and cappuccinos? It's a vibe we take seriously. Flavored isn't just a place to run to—it's a place to return to. A sanctuary where coffee is crafted with poetic precision and tables are workspaces for your next great chapter.
        </motion.p>

        <motion.p
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.15, ease: easingEntrance }}
          className="font-body text-text-muted text-[13px] leading-relaxed mb-8 max-w-[460px] italic"
        >
          "Whether you come to write, to collaborate, or to sit silently in the warmth of the morning roast — we have a corner kept for you."
        </motion.p>

        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.2, ease: easingEntrance }}
        >
          <Link
            to="/about"
            className="bg-brand-cta text-text-onDark rounded-full px-7 py-3.5 font-body font-medium text-[13px] tracking-[0.03em] hover:bg-brand-ctaHover active:scale-[0.97] transition-all duration-200 cursor-pointer shadow-soft inline-block focus:outline-2 focus:outline-offset-2 focus:outline-brand-cta"
          >
            Our Story
          </Link>
        </motion.div>
      </div>

      {/* Right Column: Lifestyle Photo with decorative overlays */}
      <div className="w-full md:w-1/2 flex items-center justify-center relative select-none">
        <div className="relative w-full max-w-[440px] aspect-[4/3] rounded-[24px] overflow-hidden shadow-medium">
          <motion.img
            src="/about-lifestyle.png"
            alt="Person enjoying coffee and writing inside Flavored Cafe"
            style={reducedMotion ? {} : { y: photoY }}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Small floating coffee beans / details around the image */}
        {!reducedMotion && (
          <motion.div
            style={{ y: leafY }}
            className="absolute -top-6 -right-6 w-16 h-16 pointer-events-none opacity-80"
          >
            <img src="/beans-cluster.png" className="w-full h-full object-contain filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.1)]" alt="" />
          </motion.div>
        )}
      </div>
    </section>
  );
};
