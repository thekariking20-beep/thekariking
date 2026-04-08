import { Facebook, Instagram, Twitter, Youtube, Send, MapPin, Phone, Mail, ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: t('nav.home'), to: '/' },
    { label: t('nav.about'), to: '/about' },
    { label: t('nav.gallery'), to: '/gallery' },
    { label: t('nav.story'), to: '/founder' },
    { label: t('nav.contact'), to: '/contact' },
  ];

  const legalLinks = [
    { label: t('footer.legal.privacy'), to: '/privacy-policy' },
    { label: t('footer.legal.terms'), to: '/terms-conditions' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-950 pt-20 pb-8 px-6 border-t border-white/5 relative">

      {/* Scroll To Top Button */}
      <button
        onClick={scrollToTop}
        className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-red-600 to-red-800 rounded-full flex items-center justify-center text-white shadow-[0_4px_20px_rgba(220,38,38,0.4)] hover:scale-110 hover:shadow-[0_6px_30px_rgba(220,38,38,0.5)] transition-all duration-300 z-20"
        aria-label="Scroll to top"
      >
        <ArrowUp size={20} />
      </button>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand Column */}
          <div className="flex flex-col gap-6">
            <Link to="/" onClick={scrollToTop} className="flex items-center gap-3 group">
              <img
                src="/images/logo.png"
                alt="Kari King Logo"
                className="w-12 h-12 object-contain group-hover:scale-110 transition-transform duration-300"
              />
              <div className="flex flex-col">
                <span className="text-xl font-black tracking-tighter leading-none text-white">KARI KING</span>
                <span className="text-[10px] font-bold tracking-widest text-red-400">கறி கிங்</span>
              </div>
            </Link>

            <p className="text-gray-400 text-sm font-medium leading-relaxed">
              {t('footer.desc')}
            </p>

            <div className="flex items-center gap-3">
              {[
                { Icon: Facebook, href: 'https://www.facebook.com/thekariking', label: 'Facebook', color: 'hover:bg-[#1877F2] hover:border-[#1877F2]' },
                { Icon: Instagram, href: 'https://www.instagram.com/karthick_tctu_president_?utm_source=qr', label: 'Instagram', color: 'hover:bg-gradient-to-br hover:from-[#E1306C] hover:to-[#F77737] hover:border-[#E1306C]' },
                { Icon: Youtube, href: 'https://www.youtube.com/@thekariking', label: 'YouTube', color: 'hover:bg-[#FF0000] hover:border-[#FF0000]' },
                { Icon: Twitter, href: 'https://www.facebook.com/thekariking', label: 'Meta / Facebook', color: 'hover:bg-[#0866FF] hover:border-[#0866FF]' },
              ].map(({ Icon, href, label, color }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`w-9 h-9 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 ${color}`}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6">
            <h4 className="text-white font-black text-lg tracking-tight">{t('footer.quickLinks')}</h4>
            <div className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={scrollToTop}
                  className="text-gray-400 text-sm font-semibold hover:text-red-500 transition-colors duration-200 w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-6">
            <h4 className="text-white font-black text-lg tracking-tight">{t('footer.contactUs')}</h4>
            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-3 text-gray-400 group">
                <MapPin size={16} className="text-red-500 shrink-0 mt-0.5" />
                <span className="text-sm font-medium group-hover:text-white transition-colors">
                  Chinnabatakanapalli, Soolagiri TK, Krishnagiri - 635119
                </span>
              </div>
              <a href="tel:+916380886374" className="flex items-center gap-3 text-gray-400 group">
                <Phone size={16} className="text-green-500 shrink-0" />
                <span className="text-sm font-medium group-hover:text-white transition-colors">
                  +91 94427 35406 / 63808 86374
                </span>
              </a>
              <a href="mailto:thekariking20@gmail.com" className="flex items-center gap-3 text-gray-400 group">
                <Mail size={16} className="text-blue-400 shrink-0" />
                <span className="text-sm font-medium group-hover:text-white transition-colors">
                  thekariking20@gmail.com
                </span>
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-6">
            <h4 className="text-white font-black text-lg tracking-tight">{t('footer.newsletter')}</h4>
            <p className="text-gray-400 text-sm font-medium">
              {t('footer.newsletterSub')}
            </p>
            <div className="relative">
              <input
                type="email"
                placeholder={t('footer.emailPlaceholder') as string}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 text-sm font-medium text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-600/30 focus:border-red-600/40 transition-all"
              />
              <button className="absolute right-1.5 top-1.5 bottom-1.5 bg-red-600 text-white px-3.5 rounded-xl hover:bg-red-700 hover:scale-105 transition-all duration-300">
                <Send size={16} />
              </button>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm pb-20 md:pb-4">
          <p className="text-gray-300 font-semibold">
            © {currentYear} <span className="text-white font-bold">Kari King</span>. {t('footer.rights')}
          </p>
          <div className="flex items-center gap-6">
            {legalLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={scrollToTop}
                className="text-gray-300 font-semibold hover:text-red-500 transition-colors duration-200 underline underline-offset-4 decoration-gray-600 hover:decoration-red-500"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
