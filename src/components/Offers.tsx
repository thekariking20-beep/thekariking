import { motion } from 'motion/react';
import { Gift, Zap, ArrowRight, Sparkles, Clock, Coins, Timer, Star } from 'lucide-react';

export const Offers = () => {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12">

          {/* ── Offer Card ── */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative bg-gradient-to-br from-sky-500 to-blue-600 rounded-[3rem] p-10 md:p-12 text-white overflow-hidden group hover:shadow-[0_20px_50px_rgba(59,130,246,0.5)] hover:-translate-y-2 transition-all duration-500"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform duration-700" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full blur-2xl -z-10 -translate-x-1/2 translate-y-1/2" />

            <div className="flex flex-col gap-6 h-full">
              {/* Launch badge */}
              <div className="flex items-center gap-2 flex-wrap">
                <div className="flex items-center gap-2 bg-white/20 w-fit px-4 py-2 rounded-full backdrop-blur-md border border-white/20">
                  <Gift size={18} />
                  <span className="text-xs font-black tracking-widest uppercase">Special Offer</span>
                </div>
              </div>

              {/* Launch Offer — 50% */}
              <div className="bg-white/10 border border-white/20 rounded-2xl p-5 backdrop-blur-sm group-hover:bg-white/20 group-hover:border-yellow-400/50 group-hover:shadow-[0_0_30px_rgba(250,204,21,0.25)] group-hover:scale-[1.02] transition-all duration-500">
                <div className="flex items-center gap-2 mb-3">
                  <Timer size={16} className="text-yellow-300" />
                  <span className="text-yellow-300 font-black text-xs tracking-widest uppercase">🔥 Launch Offer — First 5 Days</span>
                </div>
                <h3 className="text-3xl md:text-5xl font-black leading-tight tracking-tighter">
                  Flat 50% OFF
                </h3>
                <p className="text-sm text-white/70 font-semibold mt-2">
                  Use code <span className="font-black text-white bg-white/20 px-3 py-1 rounded-lg">KARIKING50</span> at checkout.
                </p>
              </div>

              {/* After launch — 20% */}
              <div className="flex items-start gap-3 opacity-80">
                <Clock size={16} className="text-white/60 mt-0.5 shrink-0" />
                <p className="text-sm text-white/70 font-medium">
                  After launch: <span className="text-white font-bold">Flat 20% OFF</span> on your first order with code <span className="font-bold text-white bg-white/15 px-2 py-0.5 rounded-lg">KARIKING20</span>
                </p>
              </div>

              <a 
                href="https://app.kariking.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-black flex items-center gap-3 w-fit hover:scale-105 transition-transform mt-auto"
              >
                <span>Claim Now</span>
                <ArrowRight size={20} />
              </a>
            </div>
          </motion.div>

          {/* ── Refer & Earn Card ── */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative bg-brand-green rounded-[3rem] p-10 md:p-12 text-white overflow-hidden group hover:shadow-[0_20px_50px_rgba(22,163,74,0.5)] hover:-translate-y-2 transition-all duration-500"
          >
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -z-10 -translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform duration-700" />
            <div className="absolute bottom-0 right-0 w-48 h-48 bg-black/10 rounded-full blur-2xl -z-10 translate-x-1/2 translate-y-1/2" />

            <div className="flex flex-col gap-6 h-full">
              {/* Badge */}
              <div className="flex items-center gap-2 bg-white/20 w-fit px-4 py-2 rounded-full backdrop-blur-md border border-white/20">
                <Zap size={18} />
                <span className="text-xs font-black tracking-widest uppercase">Refer & Earn</span>
              </div>

              {/* Launch Offer — 10 coins */}
              <div className="bg-white/10 border border-white/20 rounded-2xl p-5 backdrop-blur-sm group-hover:bg-white/20 group-hover:border-yellow-400/50 group-hover:shadow-[0_0_30px_rgba(250,204,21,0.25)] group-hover:scale-[1.02] transition-all duration-500">
                <div className="flex items-center gap-2 mb-3">
                  <Star size={16} className="text-yellow-300" />
                  <span className="text-yellow-300 font-black text-xs tracking-widest uppercase">🚀 Launch Offer — First 5 Days</span>
                </div>
                <h3 className="text-3xl md:text-5xl font-black leading-tight tracking-tighter">
                  Earn 10 Coins
                </h3>
                <p className="text-sm text-white/70 font-semibold mt-2">
                  Per referral · 1 coin = <span className="text-yellow-300 font-black">₹20</span> · That's <span className="text-white font-black">₹200</span> per refer!
                </p>
              </div>

              {/* After launch — 5 coins */}
              <div className="flex items-start gap-3 opacity-80">
                <Coins size={16} className="text-white/60 mt-0.5 shrink-0" />
                <p className="text-sm text-white/70 font-medium">
                  After launch: Earn <span className="text-white font-bold">5 Coins</span> per referral (₹100 value)
                </p>
              </div>

              <p className="text-sm text-white/60 font-medium">
                Invite your friends & family to the Kari King community and earn rewards on every successful referral.
              </p>

              <a 
                href="https://app.kariking.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-brand-green px-8 py-4 rounded-2xl font-black flex items-center gap-3 w-fit hover:scale-105 transition-transform mt-auto"
              >
                <span>Refer Now</span>
                <Sparkles size={20} />
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
