import React from 'react';
import { motion } from 'framer-motion';
import { easingEntrance } from '../motionTokens';

interface AppPromoProps {
  reducedMotion?: boolean;
}

export const AppPromo: React.FC<AppPromoProps> = ({ reducedMotion = false }) => {
  return (
    <section
      id="app"
      className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-16 md:py-28 flex flex-col-reverse lg:flex-row items-center justify-between gap-16 overflow-hidden"
      aria-label="Mobile app"
    >
      {/* Left side: Two overlapping phone mockups */}
      <div className="w-full lg:w-1/2 flex items-center justify-center relative min-h-[380px] sm:min-h-[460px] select-none">

        <div className="absolute w-[280px] h-[280px] bg-brand-terracotta/5 rounded-full blur-[60px] z-0" />

        <div className="relative w-full max-w-[380px] flex items-center justify-center">

          {/* Phone Mockup 1 (Back) */}
          <motion.div
            initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: easingEntrance }}
            className="w-[190px] h-[350px] sm:w-[210px] sm:h-[390px] bg-surface-card border-4 border-brand-espresso rounded-[32px] shadow-medium overflow-hidden relative rotate-[-6deg] -translate-x-12 z-10 flex flex-col"
          >
            <div className="w-full h-full flex flex-col relative bg-[#F5EFE5] text-[#2B1B12] p-3 justify-between">
              <div className="flex justify-between items-center text-[9px] font-semibold text-text-secondary select-none pt-1">
                <span>Coffee</span>
                <span className="text-[12px]">🔍</span>
              </div>

              <div className="flex gap-1.5 mt-2 overflow-x-hidden">
                {['☕', '🥤', '🍰', '🍪'].map((emoji, idx) => (
                  <div key={idx} className={`text-[10px] p-1.5 rounded-lg flex items-center justify-center ${idx === 0 ? 'bg-brand-cta text-text-onDark' : 'bg-accent-iconCircleBg'}`}>
                    {emoji}
                  </div>
                ))}
              </div>

              <div className="flex-1 mt-3 flex flex-col gap-2 overflow-y-hidden">
                <div className="bg-surface-card p-2 rounded-xl flex items-center gap-2 border border-accent-dividerLine/10 shadow-soft">
                  <div className="w-8 h-8 rounded-full bg-background-baseAlt/50 flex items-center justify-center overflow-hidden">
                    <img src="/americano-cup.png" className="w-[85%] h-auto" alt="" />
                  </div>
                  <div className="text-left flex-1">
                    <div className="text-[9px] font-bold">Americano</div>
                    <div className="text-[8px] text-text-secondary">100% natural, 30ml</div>
                  </div>
                  <div className="text-[9px] font-bold text-brand-espresso">R35</div>
                </div>

                <div className="bg-surface-card p-2 rounded-xl flex items-center gap-2 border border-accent-dividerLine/10 shadow-soft">
                  <div className="w-8 h-8 rounded-full bg-background-baseAlt/50 flex items-center justify-center overflow-hidden">
                    <img src="/cappuccino-cup.png" className="w-[85%] h-auto" alt="" />
                  </div>
                  <div className="text-left flex-1">
                    <div className="text-[9px] font-bold">Cappuccino</div>
                    <div className="text-[8px] text-text-secondary">Milk 50%, 280ml</div>
                  </div>
                  <div className="text-[9px] font-bold text-brand-espresso">R40</div>
                </div>
              </div>

              <div className="border-t border-accent-dividerLine/20 pt-2 flex justify-between items-center px-2 text-[12px] text-text-secondary">
                <span>🏠</span>
                <span>🛒</span>
                <span>👤</span>
                <span>🍔</span>
              </div>
            </div>
          </motion.div>

          {/* Phone Mockup 2 (Front) */}
          <motion.div
            initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: reducedMotion ? 0 : 0.15, ease: easingEntrance }}
            className="w-[190px] h-[350px] sm:w-[210px] sm:h-[390px] bg-surface-card border-4 border-brand-espresso rounded-[32px] shadow-medium overflow-hidden absolute rotate-[6deg] translate-x-12 translate-y-4 z-20 flex flex-col"
          >
            <div className="w-full h-full flex flex-col relative bg-surface-card text-text-primary p-3 justify-between">
              <div className="flex justify-between items-center text-[8px] text-text-secondary select-none">
                <span>Back</span>
                <span>❤️</span>
              </div>

              <div className="flex-1 flex flex-col justify-between pt-2">
                <div className="w-full flex justify-center py-2 relative">
                  <img
                    src="/cappuccino-cup.png"
                    alt="Latte Grand preview in the Flavored mobile app"
                    className="w-[110px] h-[110px] object-contain filter drop-shadow-[0_8px_16px_rgba(59,35,20,0.15)] animate-float-medium"
                  />
                  <img
                    src="/beans-cluster.png"
                    className="w-8 h-8 absolute bottom-0 left-[10%] opacity-40 rotate-[35deg]"
                    alt=""
                  />
                </div>

                <div className="text-left mt-1">
                  <h4 className="font-display font-semibold text-[13px] leading-tight text-text-primary">
                    Latte Grand
                  </h4>
                  <p className="text-[8px] text-text-secondary leading-normal mt-0.5">
                    A velvety double-shot latte with silky micro-foam and a delicate rosetta art finish.
                  </p>
                  <div className="text-[8px] text-brand-gold mt-1">
                    ★★★★★ <span className="text-[7px] text-text-muted">(4.9)</span>
                  </div>
                </div>

                <div className="flex justify-between items-center border-t border-accent-dividerLine/10 pt-2 mt-2">
                  <div className="text-left">
                    <span className="text-[8px] text-text-muted block">Total Price</span>
                    <span className="text-[12px] font-bold text-brand-espresso">R55</span>
                  </div>
                  <button className="bg-brand-cta text-text-onDark text-[9px] rounded-full px-3 py-1.5 font-bold shadow-soft flex items-center gap-1 cursor-pointer hover:bg-brand-ctaHover transition-colors">
                    Add to Cart <span>+</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right side: App copy */}
      <div className="w-full lg:w-1/2 text-left z-20 lg:pl-10">
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, ease: easingEntrance }}
        >
          <h2 className="font-display font-semibold text-text-primary text-[28px] sm:text-[32px] leading-tight tracking-[-0.01em] mb-6">
            App is Available
          </h2>
        </motion.div>

        <motion.p
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.1, ease: easingEntrance }}
          className="font-body text-text-secondary text-[13.5px] leading-relaxed mb-6"
        >
          Order ahead, track your loyalty rewards, and skip the queue. The Flavored app brings our full menu and exclusive offers straight to your pocket — available on iOS and Android.
        </motion.p>

        {/* Store Badges */}
        <div className="flex flex-wrap items-center gap-4 mt-8">
          <motion.a
            href="#"
            initial={reducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            whileInView={reducedMotion ? {} : { opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              type: reducedMotion ? "tween" : "spring",
              stiffness: 220,
              damping: 14,
              delay: reducedMotion ? 0 : 0.3,
            }}
            whileHover={reducedMotion ? {} : { scale: 1.03 }}
            whileTap={reducedMotion ? {} : { scale: 0.97 }}
            className="flex items-center gap-2.5 bg-brand-espresso text-text-onDark px-4 py-2 rounded-xl border border-accent-dividerLine/10 shadow-medium hover:bg-brand-coffeeBrown transition-colors duration-200 cursor-pointer focus:outline-2 focus:outline-offset-2 focus:outline-brand-cta"
            aria-label="Download Flavored on the App Store"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,22C14.32,22.05 13.89,21.24 12.37,21.24C10.84,21.24 10.37,22 9.09,22.05C7.81,22.1 6.8,20.77 5.96,19.55C4.25,17.05 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.1,16.67C20.08,16.74 19.67,18.11 18.71,19.5M15.97,4.17C16.63,3.37 17.07,2.28 16.95,1C16,1.04 14.9,1.6 14.24,2.38C13.68,3.04 13.19,4.14 13.34,5.39C14.39,5.47 15.4,4.88 15.97,4.17Z" />
            </svg>
            <div className="text-left leading-none">
              <span className="text-[7.5px] uppercase tracking-wider text-text-muted font-body block">Download on the</span>
              <span className="text-[11px] font-semibold font-body block mt-0.5">App Store</span>
            </div>
          </motion.a>

          <motion.a
            href="#"
            initial={reducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            whileInView={reducedMotion ? {} : { opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              type: reducedMotion ? "tween" : "spring",
              stiffness: 220,
              damping: 14,
              delay: reducedMotion ? 0 : 0.4,
            }}
            whileHover={reducedMotion ? {} : { scale: 1.03 }}
            whileTap={reducedMotion ? {} : { scale: 0.97 }}
            className="flex items-center gap-2.5 bg-brand-espresso text-text-onDark px-4 py-2 rounded-xl border border-accent-dividerLine/10 shadow-medium hover:bg-brand-coffeeBrown transition-colors duration-200 cursor-pointer focus:outline-2 focus:outline-offset-2 focus:outline-brand-cta"
            aria-label="Get Flavored on Google Play"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M5,3H19A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5A2,2 0 0,1 3,19V5A2,2 0 0,1 5,3M17.5,12L8,6.5V17.5L17.5,12Z" />
            </svg>
            <div className="text-left leading-none">
              <span className="text-[7.5px] uppercase tracking-wider text-text-muted font-body block">Get it on</span>
              <span className="text-[11px] font-semibold font-body block mt-0.5">Google Play</span>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
};
