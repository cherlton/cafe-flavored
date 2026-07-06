import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { easingEntrance } from '../motionTokens';

interface ProductRowProps {
  reducedMotion?: boolean;
  addToCart: (item: { id: string; name: string; price: string; image: string }) => void;
  toggleLike: (id: string, name: string) => void;
  likes: string[];
}

export const ProductRow: React.FC<ProductRowProps> = ({
  reducedMotion = false,
  addToCart,
  toggleLike,
  likes,
}) => {
  const products = [
    {
      id: 'espresso-manifesto',
      name: 'The Espresso Manifesto',
      desc: 'A double shot of courage for your quiet mornings — intense. Pure. Unapologetic.',
      price: 'R35',
      image: '/product-espresso.png',
    },
    {
      id: 'velvet-chaos-latte',
      name: 'Velvet Chaos Latte',
      desc: 'Creamy espresso layered with spiced oat milk, cinnamon dust, and a hint of mischief.',
      price: 'R45',
      image: '/product-latte.png',
    },
    {
      id: 'cappuccino-art',
      name: 'White Chocolate Cappuccino',
      desc: 'Velvety white chocolate melts into espresso topped with cloud-like foam.',
      price: 'R40',
      image: '/product-cappuccino-art.png',
    },
  ];

  const handleImageClick = (product: typeof products[0]) => {
    addToCart(product);
  };

  return (
    <section
      id="menu-preview"
      className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-16 md:py-24 overflow-hidden"
      aria-label="Featured drinks"
    >
      {/* Header (Removed emoji) */}
      <div className="text-center mb-16">
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, ease: easingEntrance }}
        >
          <h2 className="font-display font-semibold text-text-primary text-[32px] sm:text-[38px] leading-tight tracking-[-0.01em] mb-2">
            What Fuels the Bold
          </h2>
          <span className="font-body text-brand-terracotta text-[12px] font-semibold tracking-[0.04em] uppercase block">
            Not Just Drinks — These Are Liquid Chapters
          </span>
        </motion.div>
      </div>

      {/* 3-card Showcase */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-12">
        {products.map((product, idx) => {
          const isLiked = likes.includes(product.id);
          return (
            <motion.div
              key={product.id}
              initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                ease: easingEntrance,
                delay: reducedMotion ? 0 : idx * 0.15,
              }}
              className="group bg-gradient-to-b from-brand-coffeeBrown to-brand-espresso rounded-[28px] shadow-cardLift hover:shadow-medium p-6 flex flex-col items-center justify-between border border-brand-coffeeBrown/30 transition-all duration-300 relative pt-12 pb-14 text-text-onDark"
            >
              {/* Perfect Circular Image Frame - Zoomed in to hide imperfect backgrounds */}
              <button
                onClick={() => handleImageClick(product)}
                className="w-[180px] h-[180px] rounded-full bg-white/5 flex items-center justify-center mb-6 overflow-hidden relative group-hover:bg-white/10 transition-colors duration-300 cursor-pointer focus:outline-none border-2 border-brand-caramel/20 aspect-square shrink-0"
                aria-label={`Order ${product.name} directly`}
              >
                <motion.img
                  src={product.image}
                  alt={`${product.name} — Click to order`}
                  whileHover={reducedMotion ? {} : { scale: 1.4 }}
                  className="w-full h-full object-cover scale-[1.3] rounded-full transition-transform duration-300"
                />
                {/* Visual Order Overlay */}
                <div className="absolute inset-0 bg-brand-espresso/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-full">
                  <span className="font-body text-[12px] font-semibold text-text-onDark bg-brand-cta/90 px-3.5 py-1.5 rounded-full shadow-soft">
                    Quick Add +
                  </span>
                </div>
              </button>

              <div className="text-center w-full flex-grow flex flex-col items-center">
                <h3 className="font-display font-semibold text-text-onDark text-[19px] sm:text-[21px] leading-snug mb-3">
                  {product.name}
                </h3>
                <p className="font-body text-text-onDark/75 text-[12.5px] leading-relaxed mb-6 max-w-[220px]">
                  {product.desc}
                </p>
              </div>

              {/* Action Buttons connected to global Cart and Likes state */}
              <div className="flex items-center gap-3 justify-center mb-4">
                <motion.button
                  whileHover={reducedMotion ? {} : { scale: 1.05 }}
                  whileTap={reducedMotion ? {} : { scale: 0.95 }}
                  onClick={() => addToCart(product)}
                  className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-text-onDark hover:bg-brand-cta hover:border-brand-cta transition-colors duration-200 cursor-pointer shadow-soft focus:outline-2 focus:outline-offset-2 focus:outline-brand-cta"
                  aria-label={`Add ${product.name} to cart`}
                >
                  <svg className="w-4.5 h-4.5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                </motion.button>
                <motion.button
                  whileHover={reducedMotion ? {} : { scale: 1.05 }}
                  whileTap={reducedMotion ? {} : { scale: 0.95 }}
                  onClick={() => toggleLike(product.id, product.name)}
                  className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors duration-200 cursor-pointer shadow-soft focus:outline-2 focus:outline-offset-2 focus:outline-brand-cta ${
                    isLiked
                      ? 'bg-brand-cta border-brand-cta text-text-onDark'
                      : 'bg-white/10 border-white/20 text-text-onDark hover:bg-brand-cta hover:border-brand-cta'
                  }`}
                  aria-label={`Add ${product.name} to wishlist`}
                >
                  <svg
                    className={`w-4.5 h-4.5 ${isLiked ? 'fill-current stroke-current' : 'fill-none stroke-current'}`}
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </motion.button>
              </div>

              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-brand-caramel text-brand-espresso rounded-full px-6 py-2 font-body font-semibold text-[13px] tracking-[0.03em] shadow-medium border border-brand-caramel/20 z-20">
                {product.price}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Action CTA below the cards */}
      <div className="text-center mt-12">
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.2, ease: easingEntrance }}
        >
          <Link
            to="/menu"
            className="bg-brand-cta text-text-onDark rounded-full px-8 py-3.5 font-body font-medium text-[13.5px] tracking-[0.03em] hover:bg-brand-ctaHover active:scale-[0.97] transition-all duration-200 cursor-pointer shadow-soft inline-block focus:outline-2 focus:outline-offset-2 focus:outline-brand-cta"
          >
            Explore Full Menu
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
