import { motion } from 'motion/react';
import { Apple, Play, Smartphone, CheckCircle2, Star, Menu } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=in.kariking.app';

export const AppDownload = () => {
  const { t } = useTranslation();

  return (
    <section className="py-16 md:py-20 px-4 md:px-6 bg-brand-cream/50 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="bg-brand-dark rounded-[3rem] p-8 md:p-14 lg:p-20 text-white relative overflow-hidden">
          {/* Background Glow */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-red/10 rounded-full blur-[100px] -z-10 translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-brand-green/10 rounded-full blur-[80px] -z-10 -translate-x-1/2 translate-y-1/2" />

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col gap-6 md:gap-8"
            >
              <div className="flex flex-col gap-3">
                <span className="text-brand-green font-black tracking-widest uppercase text-xs">{t('appDownload.tag')}</span>
                <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight">
                  {t('appDownload.title1')} <br />
                  <span className="text-brand-red">{t('appDownload.title2')}</span>
                </h2>
              </div>

              <div className="flex flex-col gap-4">
                {[
                  t('appDownload.feature1'),
                  t('appDownload.feature2'),
                  t('appDownload.feature3'),
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 group">
                    <div className="w-6 h-6 flex-none bg-brand-green/20 rounded-md flex items-center justify-center text-brand-green group-hover:bg-brand-green group-hover:text-white transition-all">
                      <CheckCircle2 size={16} />
                    </div>
                    <span className="text-base text-white/80 font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  type="button"
                  disabled
                  className="relative bg-white text-brand-dark px-6 py-3 rounded-xl font-black flex items-center gap-3 shadow-xl disabled:opacity-80 disabled:cursor-not-allowed"
                >
                  <div className="absolute -top-3 -right-2 bg-yellow-400 text-black text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-md shadow-sm border border-yellow-500/20">
                    Coming Soon
                  </div>
                  <Apple size={22} fill="currentColor" />
                  <div className="flex flex-col items-start leading-none opacity-50">
                    <span className="text-[10px] font-bold">Download on the</span>
                    <span className="text-base">{t('appDownload.appStore')}</span>
                  </div>
                </button>
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative bg-white text-brand-dark px-6 py-3 rounded-xl font-black flex items-center gap-3 hover:scale-105 transition-transform active:scale-95 shadow-xl cursor-pointer"
                >
                  <div className="absolute -top-3 -right-2 bg-brand-green text-white text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-md shadow-sm border border-green-700/20">
                    Available Now
                  </div>
                  <Play size={22} fill="currentColor" className="text-brand-green" />
                  <div className="flex flex-col items-start leading-none">
                    <span className="text-[10px] font-bold text-gray-600">Download on</span>
                    <span className="text-base">{t('appDownload.playStore')}</span>
                  </div>
                </a>
              </div>
            </motion.div>

            {/* Right Phone Mockup */}
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative flex justify-center lg:justify-end"
            >
              <div className="relative w-[280px] h-[580px] bg-brand-dark border-8 border-white/10 rounded-[3rem] shadow-2xl overflow-hidden group border-b-[16px]">
                {/* Mock App UI */}
                <div className="absolute inset-0 bg-[#F5F5F7] p-5 flex flex-col pt-8 font-sans">
                  
                  {/* Top Bar showing logo */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full overflow-hidden bg-white p-1.5 shadow-sm border border-black/5 flex items-center justify-center">
                        <img src="/images/logo.png" alt="Kari King" className="w-full h-full object-contain filter drop-shadow-sm" />
                      </div>
                      <span className="font-black text-sm text-gray-900 tracking-tight font-display">KARI KING</span>
                    </div>
                    <div className="flex flex-col items-end gap-1 w-6 py-1">
                      <div className="w-full h-[2px] bg-gray-500 rounded-full" />
                      <div className="w-2/3 h-[2px] bg-gray-500 rounded-full" />
                    </div>
                  </div>
                  
                  {/* App Store style Hero app details */}
                  <div className="bg-white rounded-[1.25rem] p-4 shadow-[0_4px_24px_rgba(0,0,0,0.04)] mb-4 border border-black/[0.04]">
                    <div className="flex gap-4">
                      <div className="w-16 h-16 bg-[#1a1a1a] rounded-xl flex items-center justify-center shadow-inner p-2 border border-black/10">
                        <img src="/images/logo.png" alt="App Icon" className="w-full h-full object-contain" />
                      </div>
                      <div className="flex flex-col flex-1 justify-center">
                        <h3 className="font-black text-gray-900 text-lg leading-none font-display">Kari King</h3>
                        <p className="text-[11px] font-bold text-red-600 mt-1">Farm Fresh Meat & Dairy</p>
                        <div className="flex items-center gap-1 mt-1 text-[11px] text-gray-500 font-bold">
                          <span className="flex items-center text-yellow-400"><Star size={12} className="fill-yellow-400" /></span>
                          4.9 • 50K+ Installs
                        </div>
                      </div>
                    </div>
                    {/* Action Button */}
                    <a
                      href={PLAY_STORE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full mt-4 py-2.5 bg-[#007AFF] text-white font-bold text-[13px] rounded-full shadow-[0_4px_14px_rgba(0,122,255,0.3)] hover:bg-blue-600 active:scale-[0.98] transition-all flex items-center justify-center"
                    >
                      DOWNLOAD
                    </a>
                  </div>
                  
                  {/* Mock Categories / Screenshots */}
                  <p className="text-[11px] font-black text-gray-800 uppercase tracking-widest mb-3 pl-1">Top Rated</p>
                  <div className="grid grid-cols-2 gap-3 flex-1 pb-4">
                     <div className="bg-white rounded-2xl shadow-sm border border-black/5 overflow-hidden flex flex-col h-full transform origin-bottom hover:scale-[1.02] transition-transform">
                       <div className="h-[65%] w-full bg-gray-100 flex items-center justify-center relative">
                         <img src="/images/rabbit_meat.jpg" className="w-full h-full object-cover" alt="Product" />
                         <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded text-[8px] font-bold text-gray-800 shadow-sm">Premium</div>
                       </div>
                       <div className="p-3 flex-1 flex flex-col justify-end bg-gradient-to-b from-white to-gray-50/50">
                         <div className="h-2 w-3/4 bg-gray-200 rounded-full mb-2" />
                         <div className="h-2 w-1/2 bg-gray-200 rounded-full" />
                       </div>
                     </div>

                     <div className="bg-white rounded-2xl shadow-sm border border-black/5 overflow-hidden flex flex-col h-full transform origin-bottom hover:scale-[1.02] transition-transform">
                       <div className="h-[65%] w-full bg-gray-100 flex items-center justify-center relative">
                         <img src="/images/premium_delivery.png" className="w-full h-full object-cover" alt="Box" />
                       </div>
                       <div className="p-3 flex-1 flex flex-col justify-end bg-gradient-to-b from-white to-gray-50/50">
                         <div className="h-2 w-full bg-gray-200 rounded-full mb-2" />
                         <div className="h-2 w-2/3 bg-gray-200 rounded-full" />
                       </div>
                     </div>
                  </div>
                </div>
                
                {/* Gloss Effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 md:-top-10 md:-right-10 bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-3xl shadow-2xl text-white z-10 hidden sm:block"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-green-500/30">
                    <Smartphone size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold opacity-70 tracking-wide uppercase">Active Users</p>
                    <p className="text-lg font-black leading-none">50,000+</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
