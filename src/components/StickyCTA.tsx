import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, Phone, Smartphone, ShoppingBag } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const WHATSAPP_BULK_MSG = encodeURIComponent(
  `Hello Kari King Team,\n\nI am interested in placing a *Bulk Order* for fresh meat.\n\nCould you please share details on:\n• Minimum order quantity\n• Bulk pricing & discounts\n• Delivery schedule & coverage area\n• Available meat varieties\n\nLooking forward to a long-term business relationship.\n\nThank you.`
);

export const FloatingWhatsApp = () => {
  const { t } = useTranslation();
  return (
    <motion.a
      href={`https://wa.me/916380886374?text=${WHATSAPP_BULK_MSG}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      transition={{ delay: 1 }}
      className="fixed bottom-28 right-6 z-50 flex items-center gap-3 group"
    >
      {/* Tooltip label */}
      <div className="
        opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none
        bg-white text-gray-900 text-sm font-semibold px-4 py-2.5 rounded-xl 
        shadow-xl border border-gray-100 whitespace-nowrap
        translate-x-2 group-hover:translate-x-0
      ">
        <p className="font-bold text-gray-800">{t('stickyCTA.waBulkT')}</p>
        <p className="text-xs text-gray-500 font-normal mt-0.5">{t('stickyCTA.waBulkS')}</p>
      </div>

      {/* Green bubble with real WhatsApp icon */}
      <div className="relative w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-[0_8px_30px_rgba(37,211,102,0.55)]">
        <svg viewBox="0 0 32 32" width="28" height="28" fill="white" xmlns="http://www.w3.org/2000/svg">
          <path d="M16.002 2.667C8.637 2.667 2.667 8.637 2.667 16c0 2.34.643 4.615 1.862 6.604L2.667 29.333l6.927-1.816A13.282 13.282 0 0 0 16.002 29.333c7.363 0 13.331-5.97 13.331-13.333S23.365 2.667 16.002 2.667zm0 24.445a11.07 11.07 0 0 1-5.64-1.546l-.404-.24-4.112 1.079 1.098-4.007-.263-.41A11.065 11.065 0 0 1 4.89 16c0-6.122 4.988-11.111 11.112-11.111S27.113 9.878 27.113 16c0 6.123-4.988 11.112-11.112 11.112zm6.096-8.32c-.334-.167-1.974-.974-2.28-1.085-.307-.11-.53-.167-.754.167-.222.334-.863 1.085-1.057 1.307-.194.223-.39.25-.724.084-.334-.167-1.41-.52-2.685-1.657-.993-.886-1.663-1.98-1.858-2.314-.194-.334-.02-.515.146-.681.15-.15.334-.39.5-.584.167-.195.223-.334.334-.557.11-.222.056-.417-.028-.584-.083-.167-.753-1.813-1.032-2.484-.272-.653-.547-.564-.753-.574-.194-.01-.417-.012-.64-.012-.223 0-.585.083-.891.417-.307.334-1.17 1.14-1.17 2.786 0 1.647 1.197 3.237 1.364 3.46.167.222 2.355 3.596 5.708 5.043.798.344 1.42.55 1.905.703.8.255 1.53.219 2.106.133.642-.096 1.974-.807 2.252-1.587.279-.78.279-1.45.195-1.587-.083-.139-.307-.223-.64-.39z"/>
        </svg>
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 animate-ping" />
      </div>
    </motion.a>
  );
};

export const StickyCTA = () => {
  const [isVisible, setIsVisible] = React.useState(false);
  const { t } = useTranslation();

  React.useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      const distanceFromBottom = docHeight - scrollY - windowHeight;

      // Show only when scrolled past 500px AND not near footer (300px from bottom)
      setIsVisible(scrollY > 500 && distanceFromBottom > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-0 left-0 right-0 z-[55] hidden md:block"
        >
          {/* Shimmer top border */}
          <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-80" />

          {/* Main bar */}
          <div
            className="relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #0a0a0a 0%, #1a0000 50%, #0a0a0a 100%)',
              boxShadow: '0 -12px 60px rgba(204,0,0,0.35)',
            }}
          >
            {/* Subtle animated background glow */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[120px] rounded-full opacity-20 blur-3xl"
                style={{ background: 'radial-gradient(ellipse, #CC0000, transparent)' }}
              />
            </div>

            <div className="relative max-w-screen-2xl mx-auto flex items-center justify-between gap-6 px-8 py-4">
              
              {/* Left: Brand message */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br from-red-600 to-red-900 shadow-[0_0_20px_rgba(204,0,0,0.5)]">
                  <ShoppingBag className="text-white" size={22} />
                </div>
                <div>
                  <p className="font-black text-lg leading-tight tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]" style={{ color: '#FFFFFF' }}>
                    {t('stickyCTA.barTitle')}
                  </p>
                  <p className="text-gray-300 text-xs mt-0.5 font-semibold">
                    🚀 {t('stickyCTA.barSub')} <span className="text-yellow-400 font-bold">500</span>
                  </p>
                </div>
              </div>

              {/* Right: CTAs */}
              <div className="flex items-center gap-3">
                {/* Phone */}
                <a
                  href="tel:+916380886374"
                  className="flex items-center gap-2 text-gray-300 hover:text-white font-semibold text-sm transition-colors px-4 py-2.5 rounded-xl border border-white/10 hover:border-white/30 bg-white/5 hover:bg-white/10"
                >
                  <Phone size={15} />
                  <span>+91 63808 86374</span>
                </a>

                {/* Order via App */}
                <motion.a
                  href="https://app.kariking.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="relative flex items-center gap-2.5 overflow-hidden px-6 py-2.5 rounded-xl font-bold text-sm text-black"
                  style={{
                    background: 'linear-gradient(135deg, #FFD700, #FFA500)',
                    boxShadow: '0 0 24px rgba(255,200,0,0.5)',
                  }}
                >
                  {/* Shimmer */}
                  <span
                    className="absolute inset-0 opacity-30 animate-[shimmer_2s_infinite]"
                    style={{
                      background: 'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.6) 50%, transparent 70%)',
                      backgroundSize: '200% 100%',
                    }}
                  />
                  <Smartphone size={16} className="relative z-10" />
                  <span className="relative z-10 uppercase tracking-wider">{t('stickyCTA.orderApp')}</span>
                </motion.a>


              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
