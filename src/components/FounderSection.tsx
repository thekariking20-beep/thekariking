import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Quote, Star, Users, MapPin } from 'lucide-react';

const stats = [
  { number: '5,000+', label: 'Families Served' },
  { number: '5+', label: 'Years Experience' },
  { number: '100%', label: 'Organic & Fresh' },
  { number: '4.9★', label: 'Customer Rating' },
];

// Words to reveal with typing effect
const quoteWords = `"Our foundation is built on ethical farming and uncompromising hygiene standards. We are not just supplying meat; we are building a sustainable, farm-to-table ecosystem that honors local agriculture while delivering premium quality to our clients." 🌱`.split(' ');

const descWords = `A recognized industry leader across the Krishnagiri and Soolagiri regions, our founder has established robust supply chains with local farmers 👨‍🌾. Under his guidance, Kari King has become the trusted partner for over`.split(' ');

export const FounderSection = () => {
  return (
    <section className="relative bg-gray-950 overflow-hidden py-16 md:py-24">

      {/* Subtle red radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_50%,rgba(139,0,0,0.15),transparent_65%)] pointer-events-none" />

      <div className="max-w-screen-xl mx-auto px-5 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* ── Left: Founder Photo ── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center lg:justify-start group/photo"
          >
            {/* Decorative ring — glows on hover */}
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-red-700/30 to-yellow-500/10 blur-xl group-hover/photo:from-red-600/50 group-hover/photo:to-yellow-400/20 transition-all duration-700" />

            {/* Photo frame */}
            <div className="relative w-64 sm:w-72 md:w-80 aspect-[3/4] rounded-3xl overflow-hidden border-2 border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.6)] group-hover/photo:border-red-600/30 group-hover/photo:shadow-[0_30px_100px_rgba(220,38,38,0.25)] transition-all duration-700 bg-gradient-to-br from-[#050505] to-red-950/40">
              <img
                src="/images/founder.png"
                alt="Founder of Kari King"
                className="w-full h-full object-cover object-[center_30%] group-hover/photo:scale-110 transition-transform duration-1000 ease-out"
              />
              {/* Subtle bottom gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              {/* Red tint overlay on hover */}
              <div className="absolute inset-0 bg-red-900/0 group-hover/photo:bg-red-900/10 transition-colors duration-700 pointer-events-none" />

              {/* Name badge */}
              <div className="absolute bottom-5 left-5 right-5">
                <div className="bg-black/60 backdrop-blur-md rounded-2xl px-4 py-3 border border-white/10 group-hover/photo:border-red-600/30 transition-colors duration-500">
                  <p className="text-yellow-400 font-black text-base tracking-tight">Founder & Owner</p>
                  <p className="text-white/70 text-xs font-medium mt-0.5">The Kari King, Krishnagiri</p>
                </div>
              </div>
            </div>

            {/* Floating "Known Locally" badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute -top-4 -right-4 lg:-right-8 bg-gradient-to-br from-yellow-400 to-yellow-600
                text-gray-900 rounded-2xl px-4 py-3 shadow-xl font-black text-sm text-center leading-tight"
            >
              <MapPin size={14} className="inline mb-0.5 mr-1" />
              Known &<br />Trusted Locally
            </motion.div>

            {/* Rating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.65 }}
              className="absolute -bottom-6 -right-4 lg:-right-8 bg-white rounded-2xl px-4 py-3
                shadow-xl flex items-center gap-2"
            >
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} className="text-yellow-500" fill="#EAB308" />
                ))}
              </div>
              <span className="text-gray-900 font-black text-sm">4.9 / 5</span>
            </motion.div>
          </motion.div>

          {/* ── Right: Content with typing reveal ── */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-yellow-400 font-bold text-[10px] md:text-xs tracking-[0.3em] uppercase mb-3"
            >
              Vision & Leadership 🚀
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-white font-black text-2xl md:text-3xl lg:text-4xl tracking-tight leading-[1.1] mb-4"
            >
              Rooted in Tradition.<br />
              <span className="text-red-500">Committed to Excellence 🏆</span>
            </motion.h2>

            {/* Pull quote — word-by-word reveal */}
            <div className="relative mb-5 pl-4 border-l-4 border-red-600">
              <Quote className="text-red-600/40 absolute -top-1 -left-1" size={16} />
              <p className="text-gray-300 text-sm md:text-base leading-relaxed font-medium italic">
                {quoteWords.map((word, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, filter: 'blur(4px)' }}
                    whileInView={{ opacity: 1, filter: 'blur(0px)' }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.3, delay: 0.2 + i * 0.03 }}
                    className="inline-block mr-[0.3em]"
                  >
                    {word}
                  </motion.span>
                ))}
              </p>
            </div>

            {/* Description — word-by-word reveal */}
            <p className="text-gray-400 text-xs md:text-sm leading-relaxed mb-6">
              {descWords.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, filter: 'blur(4px)' }}
                  whileInView={{ opacity: 1, filter: 'blur(0px)' }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.25, delay: 0.1 + i * 0.025 }}
                  className="inline-block mr-[0.3em]"
                >
                  {word}
                </motion.span>
              ))}{' '}
              <motion.strong
                initial={{ opacity: 0, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, filter: 'blur(0px)' }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.8 }}
                className="text-white inline"
              >
                5,000+ households & businesses 🤝
              </motion.strong>
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.9 }}
                className="inline"
              >
                , setting the benchmark for organic quality.
              </motion.span>
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
                  className="bg-white/5 border border-white/10 rounded-2xl p-3 text-center hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                >
                  <p className="text-white font-black text-lg md:text-xl tracking-tight">{s.number}</p>
                  <p className="text-gray-400 text-[9px] md:text-[10px] font-semibold uppercase tracking-wider mt-0.5">{s.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Community trust pill */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="flex -space-x-2">
                {['https://i.pravatar.cc/40?img=11', 'https://i.pravatar.cc/40?img=22', 'https://i.pravatar.cc/40?img=33', 'https://i.pravatar.cc/40?img=44'].map((src, i) => (
                  <img key={i} src={src} alt="Customer" className="w-7 h-7 rounded-full border-2 border-gray-950 object-cover" />
                ))}
              </div>
              <p className="text-gray-400 text-xs font-medium">
                <span className="text-white font-bold">Preferred Vendor 💼</span> across Krishnagiri &amp; Soolagiri
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <Link
                to="/founder"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-red-700 to-red-900
                  text-white font-bold text-xs px-6 py-3 rounded-full
                  shadow-[0_6px_24px_rgba(204,0,0,0.35)] hover:shadow-[0_10px_32px_rgba(204,0,0,0.5)]
                  hover:scale-105 transition-all duration-300"
              >
                Executive Profile 📄
              </Link>
              <a
                href="https://wa.me/916380886374?text=Hello%20Kari%20King%21"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2
                  border border-white/20 text-white font-bold text-xs px-6 py-3 rounded-full
                  bg-white/5 hover:bg-white/10 transition-all duration-300"
              >
                <Users size={14} />
                Connect With Us 🤝
              </a>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
