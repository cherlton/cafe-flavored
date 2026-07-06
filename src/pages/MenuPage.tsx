import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageTransition } from '../components/PageTransition';
import { MENU_ITEMS, MENU_CATEGORIES } from '../config/bookingConfig';
import { easingEntrance } from '../motionTokens';

interface MenuPageProps {
  reducedMotion: boolean;
  addToCart: (item: { id: string; name: string; price: string; image: string }) => void;
  toggleLike: (id: string, name: string) => void;
  likes: string[];
}

const MenuPage: React.FC<MenuPageProps> = ({
  reducedMotion,
  addToCart,
  toggleLike,
  likes,
}) => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems =
    activeCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <PageTransition>
      <section
        className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-16 md:py-24"
        aria-label="Our menu"
      >
        {/* Header */}
        <motion.div
          initial={reducedMotion ? {} : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: easingEntrance }}
          className="text-center mb-16"
        >
          <span className="font-body text-brand-terracotta text-[11.5px] font-semibold tracking-[0.06em] uppercase mb-3 block">
            Our Menu
          </span>
          <h1 className="font-display font-semibold text-text-primary text-[40px] sm:text-[52px] leading-tight tracking-[-0.02em] mb-4">
            Crafted for You
          </h1>
          <p className="font-body text-text-secondary text-[14.5px] leading-relaxed max-w-[520px] mx-auto">
            From bold espressos to delicate pastries, every item on our menu is made with care using the finest ingredients. Browse our selection and find your new favourite.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <motion.div
          initial={reducedMotion ? {} : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1, ease: easingEntrance }}
          className="flex flex-wrap items-center justify-center gap-3 mb-12"
          role="tablist"
          aria-label="Menu categories"
        >
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              role="tab"
              aria-selected={activeCategory === cat}
              className={`rounded-full px-5 py-2.5 font-body font-medium text-[13px] tracking-[0.03em] transition-all duration-200 cursor-pointer focus:outline-2 focus:outline-offset-2 focus:outline-brand-cta ${
                activeCategory === cat
                  ? 'bg-brand-coffeeBrown text-text-onDark shadow-soft'
                  : 'bg-surface-card text-text-secondary border border-accent-dividerLine/30 hover:bg-accent-iconCircleBg hover:text-text-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Menu Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          role="tabpanel"
          aria-label={`${activeCategory} items`}
        >
          {filteredItems.map((item, idx) => {
            const isLiked = likes.includes(item.id);
            return (
              <motion.article
                key={item.id}
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.5,
                  ease: easingEntrance,
                  delay: reducedMotion ? 0 : idx * 0.06,
                }}
                className="group bg-gradient-to-b from-brand-coffeeBrown to-brand-espresso rounded-[24px] shadow-soft hover:shadow-cardLift p-5 flex flex-col items-center border border-brand-coffeeBrown/30 transition-all duration-300 relative text-text-onDark pb-14 pt-8"
              >
                {/* Image Container with transparent soft white glass overlay and zoom to hide imperfect bg */}
                <button
                  onClick={() => addToCart(item)}
                  className="w-full h-[180px] rounded-[16px] bg-white/5 flex items-center justify-center mb-5 overflow-hidden relative group-hover:bg-white/10 transition-colors duration-300 cursor-pointer border border-white/10 focus:outline-none"
                  aria-label={`Order ${item.name} directly`}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover scale-[1.3] group-hover:scale-[1.4] transition-transform duration-300 rounded-xl"
                    loading="lazy"
                  />
                  {/* Quick Add Overlay */}
                  <div className="absolute inset-0 bg-brand-espresso/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="font-body text-[12px] font-semibold text-text-onDark bg-brand-cta/90 px-3.5 py-1.5 rounded-full shadow-soft">
                      Quick Add +
                    </span>
                  </div>
                </button>

                {/* Category badge */}
                <span className="font-body text-brand-caramel text-[10px] font-semibold tracking-[0.08em] uppercase mb-2">
                  {item.category}
                </span>

                {/* Info */}
                <h3 className="font-display font-semibold text-text-onDark text-[18px] leading-tight mb-2 text-center">
                  {item.name}
                </h3>
                <p className="font-body text-text-onDark/75 text-[12.5px] leading-relaxed mb-4 text-center max-w-[250px] flex-grow">
                  {item.description}
                </p>

                {/* Wishlist & Order buttons */}
                <div className="flex items-center gap-3 justify-center mb-2 z-10">
                  <motion.button
                    whileHover={reducedMotion ? {} : { scale: 1.05 }}
                    whileTap={reducedMotion ? {} : { scale: 0.95 }}
                    onClick={() => addToCart(item)}
                    className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-text-onDark hover:bg-brand-cta hover:border-brand-cta transition-colors duration-200 cursor-pointer shadow-soft focus:outline-none"
                    aria-label={`Add ${item.name} to cart`}
                  >
                    <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                  </motion.button>
                  <motion.button
                    whileHover={reducedMotion ? {} : { scale: 1.05 }}
                    whileTap={reducedMotion ? {} : { scale: 0.95 }}
                    onClick={() => toggleLike(item.id, item.name)}
                    className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors duration-200 cursor-pointer shadow-soft focus:outline-none ${
                      isLiked
                        ? 'bg-brand-cta border-brand-cta text-text-onDark'
                        : 'bg-white/10 border-white/20 text-text-onDark hover:bg-brand-cta hover:border-brand-cta'
                    }`}
                    aria-label={`Toggle favorite for ${item.name}`}
                  >
                    <svg
                      className={`w-4 h-4 ${isLiked ? 'fill-current stroke-current' : 'fill-none stroke-current'}`}
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </motion.button>
                </div>

                {/* Price Tag with Caramel styling */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-brand-caramel text-brand-espresso rounded-full px-5 py-1.5 font-body font-semibold text-[13px] tracking-[0.03em] shadow-medium border border-brand-caramel/20">
                  {item.price}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Empty state */}
        {filteredItems.length === 0 && (
          <div className="text-center py-16">
            <p className="font-body text-text-muted text-[14px]">No items found in this category.</p>
          </div>
        )}

        {/* Bottom CTA */}
        <motion.div
          initial={reducedMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: easingEntrance }}
          className="text-center mt-20"
        >
          <p className="font-body text-text-secondary text-[14.5px] mb-6">
            Ready to try something new? Book a table and let us welcome you.
          </p>
          <Link
            to="/booking"
            className="bg-brand-cta text-text-onDark rounded-full px-8 py-3.5 font-body font-medium text-[13.5px] tracking-[0.03em] shadow-soft hover:shadow-medium hover:bg-brand-ctaHover active:scale-[0.97] transition-all duration-200 cursor-pointer inline-block focus:outline-2 focus:outline-offset-2 focus:outline-brand-cta"
          >
            Book a Table
          </Link>
        </motion.div>
      </section>
    </PageTransition>
  );
};

export default MenuPage;
