import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { StickyCTA, FloatingWhatsApp } from '@/components/StickyCTA';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { Outlet, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

export const Layout = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const { pathname } = useLocation();
  const [showMobileCTA, setShowMobileCTA] = useState(true);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Hide mobile CTA near footer
  useEffect(() => {
    const handleScroll = () => {
      const distanceFromBottom =
        document.documentElement.scrollHeight - window.scrollY - window.innerHeight;
      setShowMobileCTA(distanceFromBottom > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-brand-cream selection:bg-brand-red selection:text-white">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-brand-red z-[110] origin-left"
        style={{ scaleX }}
      />

      <Navbar />

      <main>
        <Outlet />
      </main>

      <Footer />

      {/* Mobile Sticky Button — hides near footer */}
      <AnimatePresence>
        {showMobileCTA && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed bottom-6 left-6 right-6 z-40 md:hidden"
          >
            <a
              href="https://app.kariking.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full py-5 text-lg shadow-2xl flex items-center justify-center gap-3"
            >
              <span>Order Now</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <StickyCTA />
      <FloatingWhatsApp />
    </div>
  );
};
