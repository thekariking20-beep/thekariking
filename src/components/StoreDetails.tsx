import { motion } from 'motion/react';
import { MapPin, Phone, Clock, ExternalLink, ShieldCheck, ShoppingBag, MessageSquare, Star, Truck } from 'lucide-react';

export const StoreDetails = () => {
  const WHATSAPP_URL = `https://wa.me/916380886374?text=${encodeURIComponent('Hello Kari King, we are interested in discussing a bulk order partnership for an upcoming event.')}`;

  return (
    <section id="store" className="py-12 md:py-16 px-4 md:px-6 bg-[#0a0a0a] text-white overflow-hidden relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="grid grid-cols-12 h-full w-full">
          {Array.from({ length: 48 }).map((_, i) => (
            <div key={i} className="border border-white/10" />
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center font-display">
          {/* Left: Bulk Order & Delivery Poster */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Bulk Order Card */}
              <motion.a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -6 }}
                className="bg-white/5 border border-white/10 p-6 rounded-3xl flex flex-col items-center text-center gap-5 group hover:bg-white/10 transition-all shadow-xl"
              >
                <div className="w-16 h-16 bg-red-700/20 rounded-2xl flex items-center justify-center text-red-500">
                  <ShoppingBag size={32} />
                </div>
                
                <div>
                  <h4 className="text-white font-black text-xl mb-2">Corporate & Event Catering 🍱</h4>
                  <p className="text-gray-400 text-xs font-medium leading-relaxed">
                    Partner with us for high-volume supply for weddings, corporate events, and large celebrations. 
                  </p>
                </div>
                
                <div className="flex items-center gap-2 text-red-500 font-bold text-xs mt-auto">
                  <MessageSquare size={14} />
                  <span>Enquire Now</span>
                </div>
              </motion.a>

              {/* Delivery Info Card */}
              <motion.a
                href="#contact"
                whileHover={{ y: -6 }}
                className="bg-white/5 border border-white/10 p-6 rounded-3xl flex flex-col items-center text-center gap-5 group hover:bg-white/10 transition-all shadow-xl h-full"
              >
                <div className="w-16 h-16 bg-red-700/20 rounded-2xl flex items-center justify-center text-red-500">
                  <Truck size={32} />
                </div>
                
                <div>
                  <h4 className="text-white font-black text-xl mb-2">Premium Logistics 🚚</h4>
                  <p className="text-gray-400 text-xs font-medium leading-relaxed">
                    Guaranteed freshness using specialized cold-chain capacity vehicles right to your doorstep.
                  </p>
                </div>
                
                <div className="flex items-center gap-2 text-red-500 font-bold text-xs mt-auto">
                  <ExternalLink size={14} />
                  <span>View Delivery Zones</span>
                </div>
              </motion.a>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-red-900/20 rounded-full blur-2xl -z-10" />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-red-900/10 rounded-full blur-2xl -z-10" />
          </motion.div>

          {/* Right: Store Details */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6 md:gap-8"
          >
            <div className="flex flex-col gap-3">
              <span className="text-red-600 font-black tracking-[0.2em] uppercase text-[10px] md:text-xs">Flagship Presence 👑</span>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-black leading-tight text-white">
                Experience Our <br />
                <span className="text-red-600 drop-shadow-sm">Executive Showroom ✨</span>
              </h2>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-md font-medium">
                Visit Soolagiri's premier destination for high-grade organic protein and farm-fresh essentials in a state-of-the-art facility. 🏥
              </p>
            </div>

            <div className="grid gap-5 md:gap-6">
              <div className="flex items-start gap-4 group">
                <div className="w-10 h-10 flex-none bg-white/5 rounded-xl flex items-center justify-center text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all shadow-inner">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-base font-bold mb-1 text-white">Corporate Headquarters 📍</h4>
                  <p className="text-gray-400 text-xs md:text-sm leading-relaxed font-medium">
                    C.R.Complex, opposite Thiru.Vi.Ka. Government School, <br />
                    Soolagiri, Tamil Nadu 635117 🏡
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-10 h-10 flex-none bg-white/5 rounded-xl flex items-center justify-center text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all shadow-inner">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-base font-bold mb-1 text-white">Priority Support 📞</h4>
                  <p className="text-gray-400 text-xs md:text-sm leading-relaxed font-medium">
                    +91 63808 86374 <br />
                    Direct Business Line Available 📱
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-10 h-10 flex-none bg-white/5 rounded-xl flex items-center justify-center text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all shadow-inner">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="text-base font-bold mb-1 text-white">Business Hours ⏰</h4>
                  <p className="text-gray-400 text-xs md:text-sm leading-relaxed font-medium">
                    Operating Daily: 05:00 AM - 10:00 PM <br />
                    Fresh Consignments Received Every Morning ☀️
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-5 pt-1">
              <a 
                href="https://maps.apple.com/?address=Soolagiri,Tamil%20Nadu%20635117"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-800 text-white font-bold px-6 py-3 rounded-full transition-all shadow-lg hover:shadow-red-900/40 active:scale-95 text-sm"
              >
                <span>Store Directions 🗺️</span>
                <ExternalLink size={16} />
              </a>
              <div className="flex items-center gap-2 text-red-500 font-bold text-xs tracking-wide">
                <ShieldCheck size={18} />
                <span className="uppercase">ISO Certified Quality Standards 🏅</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
