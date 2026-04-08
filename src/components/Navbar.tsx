import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, MapPin, ChevronRight, Globe } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.home'), href: '/' },
    { name: t('nav.gallery'), href: '/gallery' },
    { name: t('nav.about'), href: '/about' },
    { name: t('nav.ourStory'), href: '/founder' },
    { name: t('nav.contact'), href: '/contact' },
  ];

  const toggleLanguage = () => {
    const newLang = i18n.language.startsWith('en') ? 'ta' : 'en';
    i18n.changeLanguage(newLang);
  };

  const isTamil = i18n.language.startsWith('ta');

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 w-full z-[100] transition-all duration-500',
        isScrolled
          ? 'bg-black/85 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)] py-1.5 md:py-2'
          : 'bg-gradient-to-b from-black/60 to-transparent py-3 md:py-4'
      )}
    >
      <div className="w-full flex items-center justify-between px-4 md:px-12 lg:px-20">

        {/* ── Logo ── */}
        <Link to="/" className="flex items-center gap-3 group shrink-0">
          <div className="relative w-11 h-11 md:w-14 md:h-14 flex-shrink-0">
            <img
              src="/images/logo.png"
              alt="Kari King Logo"
              className="w-11 h-11 md:w-14 md:h-14 object-contain mix-blend-screen group-hover:scale-110 transition-transform duration-300"
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-lg md:text-xl font-black tracking-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] font-display">
              KARI KING
            </span>
            <span className="text-[11px] font-semibold tracking-[0.2em] text-yellow-400/90 font-sans">
              கறி கிங்
            </span>
          </div>
        </Link>

        {/* ── Desktop Nav Links ── */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                `relative px-4 py-2 text-sm font-semibold tracking-wide uppercase transition-colors duration-200 group`,
                location.pathname === link.href ? 'text-white' : 'text-gray-200 hover:text-white'
              )}
            >
              {link.name}
              <span className={cn(
                `absolute bottom-0 left-4 right-4 h-[2px] bg-gradient-to-r from-yellow-400 to-red-500 transition-transform duration-300 origin-left rounded-full`,
                location.pathname === link.href ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
              )} />
            </Link>
          ))}
        </div>

        {/* ── CTA & Lang Switch ── */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Founder Avatar */}
          <Link 
            to="/founder" 
            className="hidden sm:flex items-center justify-center w-8 h-8 md:w-9 md:h-9 rounded-full border border-white/20 overflow-hidden hover:border-yellow-400 hover:scale-105 transition-all cursor-pointer shrink-0 bg-white/10"
            title="Our Story"
          >
            <img 
              src="/images/F1.jpeg" 
              alt="Founder" 
              className="w-full h-full object-cover" 
              onError={(e) => {
                // Fallback to png if jpeg doesn't exist
                (e.target as HTMLImageElement).src = '/images/founder.png';
              }}
            />
          </Link>

          {/* Language Switcher */}
          <button 
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-3 py-1.5 md:px-4 md:py-2 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 active:scale-95 transition-all outline-none"
          >
            <Globe size={14} className={isTamil ? "text-yellow-400" : "text-white"} />
            <span className="text-xs md:text-sm font-bold uppercase tracking-wider relative">
              <span className={cn("transition-colors duration-300", !isTamil ? "text-white" : "text-gray-500")}>EN</span>
              <span className="mx-1 text-gray-600">|</span>
              <span className={cn("transition-colors duration-300", isTamil ? "text-yellow-400" : "text-gray-500")}>தமிழ்</span>
            </span>
          </button>

          <a
            href="https://app.kariking.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="
              hidden lg:flex items-center gap-2
              bg-gradient-to-r from-red-600 to-red-800
              hover:from-red-500 hover:to-red-700
              text-white font-bold text-sm uppercase tracking-wider
              px-5 py-2.5 rounded-full
              shadow-[0_0_20px_rgba(220,38,38,0.4)]
              hover:shadow-[0_0_30px_rgba(220,38,38,0.6)]
              hover:scale-105 active:scale-95
              transition-all duration-200
            "
          >
            <Phone size={14} />
            <span>{t('nav.orderNow')}</span>
          </a>

          {/* Hamburger */}
          <button
            className="md:hidden p-2 text-white hover:text-yellow-400 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden bg-black/95 backdrop-blur-xl border-t border-white/10"
          >
            <div className="flex flex-col px-6 py-6 gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={cn(
                    `flex items-center justify-between py-3 px-4 rounded-xl text-base font-semibold transition-all duration-200 group`,
                    location.pathname === link.href
                      ? 'text-white bg-white/10'
                      : 'text-gray-200 hover:text-white hover:bg-white/10'
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span>{link.name}</span>
                  <ChevronRight size={16} className="text-gray-500 group-hover:text-yellow-400 transition-colors" />
                </Link>
              ))}

              <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-3">
                <div className="flex items-center gap-2 text-gray-400 text-sm px-4">
                  <MapPin size={14} />
                  <span>{t('mobileNav.location')}</span>
                </div>
                <a
                  href="https://app.kariking.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    flex items-center justify-center gap-2
                    bg-gradient-to-r from-red-600 to-red-800
                    text-white font-bold text-sm uppercase tracking-wider
                    px-6 py-3 rounded-full mx-4
                    shadow-[0_0_20px_rgba(220,38,38,0.4)]
                  "
                >
                  <Phone size={14} />
                  {t('nav.orderNow')}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
