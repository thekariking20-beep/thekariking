import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import React from 'react';
import { useTranslation } from 'react-i18next';

export default function Founder() {
  const { t } = useTranslation();

  React.useEffect(() => {
    document.title = "Our Founder – Kari King";
  }, []);

  const milestones = [
    {
      year: '2019',
      title: t('founder.m1_title'),
      emoji: '🏡',
      description: t('founder.m1_desc'),
    },
    {
      year: '2020',
      title: t('founder.m2_title'),
      emoji: '⚠️',
      description: t('founder.m2_desc'),
    },
    {
      year: '2021',
      title: t('founder.m3_title'),
      emoji: '💡',
      description: t('founder.m3_desc'),
    },
    {
      year: '2022',
      title: t('founder.m4_title'),
      emoji: '🔥',
      description: t('founder.m4_desc'),
    },
    {
      year: t('founder.m5_year'),
      title: t('founder.m5_title'),
      emoji: '👨‍👩‍👧‍👦',
      description: t('founder.m5_desc'),
    },
  ];

  return (
    <section className="min-h-screen bg-black">
      {/* ── Cinematic Hero ── */}
      <div className="relative min-h-[70vh] md:min-h-[85vh] flex items-center justify-center overflow-hidden py-20">
        {/* Dark atmospheric background */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-950 to-red-950/30" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,0,0,0.15),transparent_70%)]" />

        <div className="relative z-10 max-w-5xl mx-auto px-5 md:px-6 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-yellow-400 font-bold text-sm tracking-[0.3em] uppercase mb-8"
          >
            {t('founder.heroTag')}
          </motion.p>

          {/* Founder placeholder — user will update */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="group relative w-32 h-32 md:w-40 md:h-40 mx-auto mb-10 rounded-full bg-gradient-to-br from-red-800 to-red-950 border-4 border-red-700/30 flex items-center justify-center shadow-[0_0_60px_rgba(139,0,0,0.4)] hover:border-yellow-400/80 hover:shadow-[0_0_100px_rgba(250,204,21,0.4)] hover:scale-110 hover:-translate-y-2 transition-all duration-500 cursor-pointer overflow-hidden"
          >
            <img src="/images/founder.png" alt="Founder of Kari King" className="w-full h-full object-cover object-[center_20%] group-hover:scale-110 transition-transform duration-700" />
          </motion.div>

          <motion.blockquote
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
          >
            <p className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-black text-white leading-[1.15] tracking-tight italic max-w-4xl mx-auto drop-shadow-xl">
              {t('founder.quote1')}
              <br className="hidden md:block" />
              {t('founder.quote2')}<span className="text-gradient">{t('founder.quote3_bold')}</span>
              <br className="hidden md:block" />
              {t('founder.quote4')}
            </p>
          </motion.blockquote>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-6 md:mt-8 text-gray-300 text-base md:text-lg font-bold tracking-[0.2em] uppercase"
          >
            {t('founder.founderTitle')}
          </motion.p>

          {/* ── Premium Trust Badges ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-10 md:mt-12 flex flex-wrap items-center justify-center gap-3 md:gap-5"
          >
            {[t('founder.badges.b1'), t('founder.badges.b2'), t('founder.badges.b3')].map((badge, idx) => (
              <div 
                key={idx} 
                className="flex items-center gap-2.5 bg-black/40 backdrop-blur-md border border-white/10 px-5 py-2.5 rounded-full shadow-[0_4px_20px_rgba(220,38,38,0.15)] hover:border-red-500/50 hover:bg-white/10 transition-colors duration-300 cursor-default"
              >
                <div className="w-5 h-5 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center shadow-inner">
                  <svg className="w-3 h-3 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={4}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-white text-xs md:text-sm font-bold tracking-wider uppercase">{badge}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ── Timeline ── */}
      <div className="relative max-w-screen-lg mx-auto px-5 md:px-6 py-16 md:py-28">
        {/* Vertical connecting line */}
        <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-red-600/60 to-transparent" />

        <div className="space-y-14 md:space-y-24">
          {milestones.map((milestone, i) => {
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className={`relative flex flex-col md:flex-row items-start md:items-center gap-8 ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-5 md:left-1/2 -translate-x-1/2 w-4 h-4 md:w-5 md:h-5 rounded-full bg-red-600 border-4 border-black shadow-[0_0_20px_rgba(220,38,38,0.6)] z-10" />

                {/* Content card */}
                <div className={`ml-14 md:ml-0 md:w-[45%] ${isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                  <div className="bg-white/5 backdrop-blur-sm rounded-2xl md:rounded-3xl p-6 md:p-10 border border-white/10 hover:border-red-500/60 hover:bg-white/10 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(220,38,38,0.25)] transition-all duration-500">
                    <div className={`flex items-center gap-4 mb-6 ${isLeft ? 'md:justify-end' : ''}`}>
                      <span className="text-3xl md:text-4xl">{milestone.emoji}</span>
                      <div>
                        <p className="text-yellow-400 font-black text-sm tracking-widest uppercase">{milestone.year}</p>
                        <h3 className="text-white font-black text-xl md:text-2xl lg:text-3xl tracking-tight">{milestone.title}</h3>
                      </div>
                    </div>
                    <p className="text-gray-300 text-sm md:text-base lg:text-lg leading-relaxed font-medium">
                      {milestone.description}
                    </p>
                  </div>
                </div>

                {/* Spacer for the other side */}
                <div className="hidden md:block md:w-[45%]" />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ── Bottom CTA ── */}
      <div className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-red-950 via-red-900 to-red-950" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,193,7,0.08),transparent_60%)]" />

        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-3xl md:text-4xl lg:text-5xl font-black text-white tracking-tight mb-5 md:mb-6"
          >
            {t('founder.ctaTitle1')} <span className="text-yellow-400">{t('founder.ctaTitle2')}</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-red-200 text-lg mb-10 font-medium"
          >
            {t('founder.ctaSub')}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="https://wa.me/916380886374?text=Hello%20Kari%20King%2C%20I%20want%20to%20know%20more%20about%20your%20mission."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary px-10 py-5 text-base"
            >
              {t('founder.ctaBtn1')}
            </a>
            <Link
              to="/contact"
              className="bg-white/10 backdrop-blur-sm text-white font-bold text-sm uppercase tracking-wider px-10 py-5 rounded-full border border-white/20 hover:bg-white/20 transition-all hover:scale-105"
            >
              {t('founder.ctaBtn2')}
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
