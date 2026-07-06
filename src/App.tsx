import { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import AboutPage from './pages/AboutPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import BookingPage from './pages/BookingPage';
import CommunityPage from './pages/CommunityPage';

function App() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const location = useLocation();

  // Cart State (Persisted in LocalStorage)
  const [cart, setCart] = useState<{ id: string; name: string; price: string; image: string; quantity: number }[]>(() => {
    const saved = localStorage.getItem('flavored_cart');
    return saved ? JSON.parse(saved) : [];
  });

  // Likes State (Persisted in LocalStorage)
  const [likes, setLikes] = useState<string[]>(() => {
    const saved = localStorage.getItem('flavored_likes');
    return saved ? JSON.parse(saved) : [];
  });

  // Toast System State
  const [toast, setToast] = useState<{ message: string; visible: boolean }>({ message: '', visible: false });

  const showToast = (message: string) => {
    setToast({ message, visible: true });
  };

  useEffect(() => {
    localStorage.setItem('flavored_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('flavored_likes', JSON.stringify(likes));
  }, [likes]);

  // Toast auto-hide
  useEffect(() => {
    if (toast.visible) {
      const timer = setTimeout(() => {
        setToast((t) => ({ ...t, visible: false }));
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast.visible]);

  // Helper Cart Logic
  const addToCart = (item: { id: string; name: string; price: string; image: string }) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === item.id);
      if (exists) {
        return prev.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    showToast(`Added ${item.name} to cart!`);
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const updateCartQuantity = (id: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(id);
      return;
    }
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, quantity: qty } : i)));
  };

  const toggleLike = (id: string, name: string) => {
    setLikes((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        showToast(`Removed ${name} from likes`);
        return prev.filter((i) => i !== id);
      }
      showToast(`Liked ${name}!`);
      return [...prev, id];
    });
  };

  // Check user prefers-reduced-motion settings
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const listener = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };

    mediaQuery.addEventListener('change', listener);
    return () => {
      mediaQuery.removeEventListener('change', listener);
    };
  }, []);

  // Initialize Lenis smooth scroll if not reduced-motion
  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reducedMotion]);

  // Scroll to top with ease (smooth scroll) on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen bg-background-base text-text-primary overflow-x-hidden selection:bg-brand-coffeeBrown/10 selection:text-brand-espresso">

      {/* Full-bleed fixed background backdrop with bokeh overlay */}
      <div className="fixed inset-0 w-full h-full -z-50 bg-warm-base" />
      <div className="backdrop-bokeh" />
      <div className="backdrop-overlay" />

      {/* Decorative floating beans (only on home page) */}
      {!reducedMotion && location.pathname === '/' && (
        <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden -z-10 select-none">
          <div className="absolute top-[85vh] left-[5%] w-16 h-16 opacity-35">
            <img
              src="/beans-cluster.png"
              alt=""
              className="w-full h-auto filter drop-shadow-[0_8px_16px_rgba(59,35,20,0.18)] animate-float-bean1"
            />
          </div>
          <div className="absolute top-[165vh] right-[4%] w-20 h-20 opacity-30">
            <img
              src="/beans-cluster.png"
              alt=""
              className="w-full h-auto filter drop-shadow-[0_10px_20px_rgba(59,35,20,0.15)] animate-float-bean2"
            />
          </div>
          <div className="absolute top-[320vh] left-[6%] w-16 h-16 opacity-25">
            <img
              src="/beans-cluster.png"
              alt=""
              className="w-full h-auto filter drop-shadow-[0_8px_16px_rgba(59,35,20,0.12)] animate-float-bean1"
            />
          </div>
        </div>
      )}

      {/* Persistent Layout Shell */}
      <Navbar
        reducedMotion={reducedMotion}
        cart={cart}
        likes={likes}
        updateCartQuantity={updateCartQuantity}
        removeFromCart={removeFromCart}
        addToCart={addToCart}
      />

      <main className="relative z-10 w-full flex flex-col" id="main-content" role="main">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <HomePage
                  reducedMotion={reducedMotion}
                  addToCart={addToCart}
                  toggleLike={toggleLike}
                  likes={likes}
                />
              }
            />
            <Route
              path="/menu"
              element={
                <MenuPage
                  reducedMotion={reducedMotion}
                  addToCart={addToCart}
                  toggleLike={toggleLike}
                  likes={likes}
                />
              }
            />
            <Route path="/about" element={<AboutPage reducedMotion={reducedMotion} />} />
            <Route path="/gallery" element={<GalleryPage reducedMotion={reducedMotion} />} />
            <Route path="/contact" element={<ContactPage reducedMotion={reducedMotion} />} />
            <Route path="/booking" element={<BookingPage reducedMotion={reducedMotion} />} />
            <Route path="/community" element={<CommunityPage reducedMotion={reducedMotion} />} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer reducedMotion={reducedMotion} />

      {/* Toast Pop-up alert feedback */}
      <AnimatePresence>
        {toast.visible && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-20 right-6 z-[100] bg-brand-espresso text-text-onDark border border-brand-caramel/30 px-5 py-3 rounded-2xl shadow-medium flex items-center gap-2.5 font-body text-[13.5px] pointer-events-none"
          >
            <span className="text-brand-caramel">☕</span>
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
