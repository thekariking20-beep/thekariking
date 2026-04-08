import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Navigation, Clock, ExternalLink } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

const DIRECTIONS_URL = 'https://www.google.com/maps/dir/?api=1&destination=The+Kari+King+Chinnabatakanapalli+Krishnagiri';
const MAP_EMBED = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d150000.0!2d78.17!3d12.72!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDQzJzEyLjAiTiA3OMKwMTAnMTIuMCJF!5e0!3m2!1sen!2sin!4v1700000000000';

export default function Contact() {
  const { t } = useTranslation();

  React.useEffect(() => {
    document.title = "Contact Kari King – Order Fresh Meat";
  }, []);
  
  return (
    <section className="min-h-screen bg-brand-cream">
      {/* ── Compact Hero ── */}
      <div className="relative h-[35vh] md:h-[40vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-black to-red-950/40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(204,0,0,0.12),transparent_70%)]" />

        <div className="relative z-10 text-center px-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-yellow-400 font-bold text-sm tracking-[0.3em] uppercase mb-4"
          >
            {t('contact.heroTag')}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl md:text-5xl lg:text-6xl font-black text-white tracking-tight"
          >
            {t('contact.heroTitle')}
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-20 h-1 bg-gradient-to-r from-red-600 to-yellow-500 mx-auto mt-5 rounded-full origin-left"
          />
        </div>
      </div>

      {/* ── Full-Width Map ── */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="relative w-full"
      >
        <div className="w-full h-[350px] sm:h-[450px] md:h-[550px] lg:h-[650px] bg-gray-200">
          <iframe
            src={MAP_EMBED}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="The Kari King — Store Location"
          />
        </div>

        {/* Floating Directions Button on Map */}
        <motion.a
          href={DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="
            absolute bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 z-20
            flex items-center gap-2 md:gap-3 px-6 md:px-8 py-3.5 md:py-4 rounded-2xl
            font-black text-white text-sm md:text-base uppercase tracking-wider
            shadow-[0_12px_40px_rgba(0,0,0,0.4)]
            transition-all duration-300
          "
          style={{
            background: 'linear-gradient(135deg, #CC0000, #8B0000)',
          }}
        >
          <Navigation size={20} fill="white" />
          {t('contact.getDirections')}
          <ExternalLink size={14} className="opacity-60" />
        </motion.a>
      </motion.div>

      {/* ── Store Info Section ── */}
      <div className="max-w-screen-lg mx-auto px-4 md:px-6 py-12 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Address Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-gray-100 hover:shadow-xl md:hover:-translate-y-1 transition-all duration-300"
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center mb-6 shadow-lg">
              <MapPin className="text-white" size={24} />
            </div>
            <p className="text-gray-500 text-xs font-bold tracking-[0.2em] uppercase mb-2">{t('contact.storeTitle')}</p>
            <h3 className="text-gray-900 font-black text-xl mb-3">{t('contact.storeName')}</h3>
            <p className="text-gray-700 font-medium leading-relaxed text-sm">
              {t('contact.address1')}<br />
              {t('contact.address2')}<br />
              {t('contact.address3')}<br />
              {t('contact.address4')}
            </p>
            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-5 text-red-600 font-bold text-sm hover:text-red-800 transition-colors"
            >
              <Navigation size={14} />
              {t('contact.openInMaps')}
            </a>
          </motion.div>

          {/* Phone Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-gray-100 hover:shadow-xl md:hover:-translate-y-1 transition-all duration-300"
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-700 flex items-center justify-center mb-6 shadow-lg">
              <Phone className="text-white" size={24} />
            </div>
            <p className="text-gray-500 text-xs font-bold tracking-[0.2em] uppercase mb-2">{t('contact.callUs')}</p>
            <div className="space-y-3">
              <a
                href="tel:+919442735406"
                className="flex items-center gap-3 group"
              >
                <span className="text-gray-900 font-black text-xl group-hover:text-green-700 transition-colors">
                  94427 35406
                </span>
              </a>
              <a
                href="tel:+916380886374"
                className="flex items-center gap-3 group"
              >
                <span className="text-gray-900 font-black text-xl group-hover:text-green-700 transition-colors">
                  63808 86374
                </span>
              </a>
            </div>
            <a
              href="tel:+919442735406"
              className="
                inline-flex items-center justify-center gap-2 mt-6 w-full
                py-3.5 rounded-xl font-bold text-sm uppercase tracking-wider
                text-white transition-all hover:scale-[1.02] active:scale-95
              "
              style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}
            >
              <Phone size={16} />
              {t('contact.callNow')}
            </a>
          </motion.div>

          {/* Email + Hours Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-gray-100 hover:shadow-xl md:hover:-translate-y-1 transition-all duration-300"
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center mb-6 shadow-lg">
              <Mail className="text-white" size={24} />
            </div>
            <p className="text-gray-500 text-xs font-bold tracking-[0.2em] uppercase mb-2">{t('contact.email')}</p>
            <a
              href="mailto:thekariking20@gmail.com"
              className="text-gray-900 font-bold text-base hover:text-blue-700 transition-colors break-all"
            >
              thekariking20@gmail.com
            </a>

            <div className="mt-8 pt-6 border-t border-gray-100">
              <div className="flex items-center gap-3 mb-3">
                <Clock size={16} className="text-yellow-500" />
                <p className="text-gray-500 text-xs font-bold tracking-[0.2em] uppercase">{t('contact.workingHours')}</p>
              </div>
              <p className="text-gray-900 font-bold text-base">{t('contact.days')}</p>
              <p className="text-gray-600 font-semibold text-sm">{t('contact.times')}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
