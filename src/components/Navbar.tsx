import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { easingEntrance } from '../motionTokens';
import { MENU_ITEMS } from '../config/bookingConfig';

interface NavbarProps {
  reducedMotion?: boolean;
  cart: { id: string; name: string; price: string; image: string; quantity: number }[];
  likes: string[];
  updateCartQuantity: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  addToCart: (item: { id: string; name: string; price: string; image: string }) => void;
}

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/about', label: 'About' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/community', label: 'Community' },
  { to: '/contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  reducedMotion = false,
  cart,
  likes,
  updateCartQuantity,
  removeFromCart,
  addToCart,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLikesOpen, setIsLikesOpen] = useState(false);
  const [isCheckoutSuccessOpen, setIsCheckoutSuccessOpen] = useState(false);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const likesCount = likes.length;

  const handleBookTableClick = () => {
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Find liked items details
  const likedItemsDetails = MENU_ITEMS.filter((item) => likes.includes(item.id));

  // Cart total price
  const cartTotal = cart.reduce((acc, item) => {
    const priceNum = parseInt(item.price.replace('R', '')) || 0;
    return acc + priceNum * item.quantity;
  }, 0);

  const handleConfirmOrder = () => {
    setIsCartOpen(false);
    setIsCheckoutSuccessOpen(true);
    // Clear cart items
    cart.forEach((item) => removeFromCart(item.id));
  };

  // --- Portaled Overlays (rendered at document.body to break out of sticky header) ---
  const overlays = createPortal(
    <>
      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.55 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 z-[200] bg-brand-espresso/90 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-[400px] bg-surface-card z-[201] shadow-cardLift border-l border-accent-dividerLine/20 flex flex-col overflow-hidden text-text-primary"
            >
              <div className="p-6 flex justify-between items-center shrink-0">
                <h3 className="font-display font-semibold text-[22px]">Your Cart</h3>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="text-text-secondary hover:text-brand-cta transition-colors p-1 cursor-pointer"
                  aria-label="Close cart"
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto space-y-4 px-6 pb-2">
                {cart.length === 0 ? (
                  <div className="text-center py-20">
                    <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-brand-caramel/10 flex items-center justify-center">
                      <svg className="w-7 h-7 text-brand-caramel fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="1.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                      </svg>
                    </div>
                    <p className="font-body text-text-muted text-[14px]">Your cart is empty.</p>
                    <p className="font-body text-text-muted/60 text-[12px] mt-1">Browse our menu to add items.</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={item.id}
                      className="bg-surface-cardAlt p-3 rounded-2xl border border-accent-dividerLine/10 flex gap-3 items-center"
                    >
                      <div className="w-14 h-14 rounded-xl bg-background-baseAlt/40 overflow-hidden flex items-center justify-center shrink-0">
                        <img
                          src={item.image}
                          alt=""
                          className="w-[140%] h-[140%] object-cover scale-[1.5]"
                        />
                      </div>
                      <div className="flex-grow min-w-0">
                        <h4 className="font-body font-semibold text-[13.5px] text-text-primary truncate">
                          {item.name}
                        </h4>
                        <span className="font-body text-brand-terracotta text-[12.5px] font-bold block mt-0.5">
                          {item.price}
                        </span>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                            className="w-6 h-6 rounded-full bg-accent-iconCircleBg flex items-center justify-center text-brand-espresso font-bold hover:bg-brand-coffeeBrown hover:text-text-onDark transition-colors text-[12px] cursor-pointer"
                          >
                            -
                          </button>
                          <span className="font-body text-[13px] font-semibold min-w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                            className="w-6 h-6 rounded-full bg-accent-iconCircleBg flex items-center justify-center text-brand-espresso font-bold hover:bg-brand-coffeeBrown hover:text-text-onDark transition-colors text-[12px] cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-text-muted hover:text-brand-cta transition-colors p-1 cursor-pointer"
                        aria-label="Remove item"
                      >
                        <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Footer Summary */}
              {cart.length > 0 && (
                <div className="border-t border-accent-dividerLine/30 p-6 space-y-4 shrink-0">
                  <div className="flex justify-between items-center font-body">
                    <span className="text-text-secondary text-[14px]">Subtotal</span>
                    <span className="font-semibold text-[17px] text-brand-espresso">R{cartTotal}</span>
                  </div>
                  <button
                    onClick={handleConfirmOrder}
                    className="w-full bg-brand-cta text-text-onDark rounded-full py-3.5 font-body font-medium text-[14px] tracking-[0.03em] shadow-soft hover:bg-brand-ctaHover transition-all cursor-pointer text-center"
                  >
                    Confirm Order
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Likes Wishlist Drawer */}
      <AnimatePresence>
        {isLikesOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.55 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsLikesOpen(false)}
              className="fixed inset-0 z-[200] bg-brand-espresso/90 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-[400px] bg-surface-card z-[201] shadow-cardLift border-l border-accent-dividerLine/20 flex flex-col overflow-hidden text-text-primary"
            >
              <div className="p-6 flex justify-between items-center shrink-0">
                <h3 className="font-display font-semibold text-[22px]">Favorites</h3>
                <button
                  onClick={() => setIsLikesOpen(false)}
                  className="text-text-secondary hover:text-brand-cta transition-colors p-1 cursor-pointer"
                  aria-label="Close favorites list"
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-4 px-6 pb-6">
                {likedItemsDetails.length === 0 ? (
                  <div className="text-center py-20">
                    <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-brand-caramel/10 flex items-center justify-center">
                      <svg className="w-7 h-7 text-brand-caramel fill-current" viewBox="0 0 24 24">
                        <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </div>
                    <p className="font-body text-text-muted text-[14px]">No favorites yet.</p>
                    <p className="font-body text-text-muted/60 text-[12px] mt-1">Tap the heart on any item to save it.</p>
                  </div>
                ) : (
                  likedItemsDetails.map((item) => (
                    <div
                      key={item.id}
                      className="bg-surface-cardAlt p-3 rounded-2xl border border-accent-dividerLine/10 flex gap-3 items-center justify-between"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-12 h-12 rounded-xl bg-background-baseAlt/40 overflow-hidden flex items-center justify-center shrink-0">
                          <img
                            src={item.image}
                            alt=""
                            className="w-[140%] h-[140%] object-cover scale-[1.5]"
                          />
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-body font-semibold text-[13px] text-text-primary truncate">
                            {item.name}
                          </h4>
                          <span className="font-body text-brand-terracotta text-[12px] font-bold block">
                            {item.price}
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => addToCart(item)}
                        className="bg-brand-coffeeBrown hover:bg-brand-espresso text-text-onDark rounded-full p-2 text-[12px] font-body transition-colors cursor-pointer shrink-0"
                        aria-label={`Add ${item.name} to cart`}
                      >
                        <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                      </button>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Checkout Success Modal */}
      <AnimatePresence>
        {isCheckoutSuccessOpen && (
          <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCheckoutSuccessOpen(false)}
              className="absolute inset-0 bg-brand-espresso"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-surface-card border border-brand-caramel/30 rounded-[32px] p-8 max-w-[450px] w-full text-center shadow-cardLift relative z-10"
            >
              <div className="w-16 h-16 rounded-full bg-brand-caramel/10 text-brand-gold flex items-center justify-center mx-auto mb-5">
                <svg className="w-8 h-8 text-brand-caramel fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h4 className="font-display font-semibold text-[24px] text-text-primary mb-3">Order Placed Successfully!</h4>
              <p className="font-body text-text-secondary text-[14px] leading-relaxed mb-6">
                Your delicious order is now being prepared by our expert baristas. We will have it hot and fresh for you shortly.
              </p>
              <button
                onClick={() => setIsCheckoutSuccessOpen(false)}
                className="w-full bg-brand-cta text-text-onDark rounded-full py-3 font-body font-medium text-[13.5px] hover:bg-brand-ctaHover transition-colors cursor-pointer"
              >
                Awesome!
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>,
    document.body
  );

  return (
    <>
      <motion.header
        id="navbar"
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: easingEntrance }}
        className="sticky top-0 z-50 w-full bg-background-base/55 backdrop-blur-md border-b border-accent-dividerLine/20"
        role="banner"
      >
        <nav className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 h-16 flex items-center justify-between" aria-label="Main navigation">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 select-none group" aria-label="Flavored — Home" onClick={handleBookTableClick}>
            <svg className="w-7 h-7 text-brand-coffeeBrown fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3" />
            </svg>
            <span className="font-display font-semibold text-xl tracking-tight text-text-primary group-hover:text-brand-coffeeBrown transition-colors duration-200">
              Flavored
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `font-body text-[11.5px] font-medium tracking-[0.06em] uppercase transition-colors duration-200 relative pb-1 ${
                    isActive
                      ? 'text-brand-cta after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-brand-cta after:rounded-full'
                      : 'text-text-secondary hover:text-text-primary'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Action Group */}
          <div className="flex items-center gap-3">
            {/* Wishlist Button */}
            <button
              onClick={() => setIsLikesOpen(true)}
              className="relative p-2 text-brand-espresso hover:text-brand-cta transition-colors duration-200 cursor-pointer focus:outline-none"
              aria-label="Open likes list"
            >
              <svg className="w-5 h-5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              {likesCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-cta text-text-onDark text-[9px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center border border-white">
                  {likesCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-brand-espresso hover:text-brand-cta transition-colors duration-200 cursor-pointer focus:outline-none"
              aria-label="Open cart"
            >
              <svg className="w-5 h-5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-coffeeBrown text-text-onDark text-[9px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center border border-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Book Table Button */}
            <Link
              to="/booking"
              onClick={handleBookTableClick}
              className="hidden sm:block bg-brand-cta text-text-onDark rounded-full px-5 py-2.5 font-body font-medium text-[13px] tracking-[0.03em] shadow-soft hover:shadow-medium hover:bg-brand-ctaHover active:scale-[0.97] transition-all duration-200 cursor-pointer focus:outline-2 focus:outline-offset-2 focus:outline-brand-cta"
            >
              Book a Table
            </Link>

            {/* Hamburger Menu */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden flex flex-col items-center justify-center w-10 h-10 rounded-full bg-accent-iconCircleBg text-brand-espresso hover:bg-accent-dividerLine/50 active:scale-95 transition-all duration-200 focus:outline-2 focus:outline-offset-2 focus:outline-brand-cta cursor-pointer"
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              <div className="w-[18px] flex flex-col gap-[5px] relative justify-center items-center">
                <span
                  className={`block h-[2px] w-full bg-current rounded-full transition-all duration-300 transform origin-center ${
                    isOpen ? 'rotate-45 translate-y-[7px]' : ''
                  }`}
                />
                <span
                  className={`block h-[2px] w-full bg-current rounded-full transition-all duration-200 ${
                    isOpen ? 'opacity-0 scale-x-0' : 'opacity-100'
                  }`}
                />
                <span
                  className={`block h-[2px] w-full bg-current rounded-full transition-all duration-300 transform origin-center ${
                    isOpen ? '-rotate-45 -translate-y-[7px]' : ''
                  }`}
                />
              </div>
            </button>
          </div>
        </nav>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: easingEntrance }}
              className="md:hidden absolute top-16 left-0 right-0 w-full bg-background-base/95 backdrop-blur-lg border-b border-accent-dividerLine/20 overflow-hidden shadow-medium z-50"
              role="menu"
            >
              <div className="px-6 py-6 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setIsOpen(false)}
                    role="menuitem"
                    className={({ isActive }) =>
                      `font-body text-[14px] font-semibold tracking-[0.06em] uppercase transition-colors py-2 ${
                        isActive ? 'text-brand-cta' : 'text-text-secondary hover:text-text-primary'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}

                <div className="pt-4 border-t border-accent-dividerLine/20">
                  <Link
                    to="/booking"
                    onClick={handleBookTableClick}
                    role="menuitem"
                    className="block w-full text-center bg-brand-cta text-text-onDark rounded-full py-3 font-body font-medium text-[13px] tracking-[0.03em] shadow-soft hover:bg-brand-ctaHover active:scale-[0.97] transition-all duration-200 cursor-pointer"
                  >
                    Book a Table
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Portaled overlays rendered at body level */}
      {overlays}
    </>
  );
};
