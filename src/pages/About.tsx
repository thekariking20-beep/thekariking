import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Leaf, ShieldCheck, HeartPulse, Tractor, MapPin } from 'lucide-react';

const trustCards = [
  {
    icon: Leaf,
    title: '100% Organic',
    description: 'No hormones, no artificial growth. Pure, natural meat as nature intended.',
    color: 'from-green-500 to-emerald-700',
    glow: 'rgba(34,197,94,0.4)',
  },
  {
    icon: HeartPulse,
    title: 'No Chemicals',
    description: 'Processed without preservatives or chemical washes. Just pure freshness.',
    color: 'from-blue-500 to-indigo-700',
    glow: 'rgba(59,130,246,0.4)',
  },
  {
    icon: ShieldCheck,
    title: 'Hygienic Cuts',
    description: 'Sanitized environments and export-grade hygiene checks at every stage.',
    color: 'from-red-500 to-rose-700',
    glow: 'rgba(239,68,68,0.4)',
  },
  {
    icon: Tractor,
    title: 'Local Farmers',
    description: 'Directly sourced from trusted Tamil Nadu farmers, empowering local agriculture.',
    color: 'from-orange-500 to-amber-700',
    glow: 'rgba(245,158,11,0.4)',
  },
];

const timeline = [
  {
    year: '2023',
    title: 'Started Locally',
    desc: 'Began with a small shop in Krishnagiri, focusing exclusively on pure native breeds and ethical sourcing.',
  },
  {
    year: '2024',
    title: 'Built Trust',
    desc: 'Expanded our network of local farmers and introduced rigorous hygiene standards, serving 5,000+ local families.',
  },
  {
    year: '2025',
    title: 'Expanded Delivery',
    desc: 'Launched our digital storefront and premium logistics to bring farm-fresh quality directly to your doorstep across the region.',
  },
];

import React from 'react';

export default function About() {
  React.useEffect(() => {
    document.title = "About Kari King – Organic Meat You Can Trust";
  }, []);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section className="min-h-screen bg-[#050505] font-sans selection:bg-brand-red selection:text-white">
      
      {/* ── Cinematic Hero ── */}
      <div ref={heroRef} className="relative h-[60vh] md:h-[80vh] flex items-center justify-center overflow-hidden bg-black">
        {/* Parallax Background */}
        <motion.div 
          style={{ y: backgroundY }}
          className="absolute inset-x-0 -inset-y-1/4 w-full h-[150%] origin-top"
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1500595046743-cd271d694d30?q=80&w=2000&auto=format&fit=crop)',
              filter: 'brightness(0.45) contrast(1.1) saturate(1.2)',
            }}
          />
        </motion.div>

        {/* Film Grain Overlay */}
        <div className="absolute inset-0 opacity-[0.04] mix-blend-overlay pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />

        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />

        <motion.div 
          style={{ y: textY, opacity: textOpacity }}
          className="relative z-10 text-center px-6 max-w-5xl mt-12"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-white/60 font-medium text-xs md:text-sm tracking-[0.4em] uppercase mb-6 md:mb-8 ml-2"
          >
            The Kari King Philosophy
          </motion.p>

          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white tracking-widest leading-[1.1] font-display"
          >
            Not Just Meat.<br/>
            <motion.span 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-block mt-2 bg-gradient-to-r from-red-600 via-red-500 to-orange-500 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(239,68,68,0.3)]"
            >
              A Promise.
            </motion.span>
          </motion.h1>
        </motion.div>
      </div>

      {/* ── Story Section (Split Screen) ── */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-32 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center">
          
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="lg:col-span-5 flex flex-col gap-8"
          >
            <div className="w-12 h-1 bg-gradient-to-r from-red-600 to-orange-500 rounded-full" />
            
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-[1.2] font-display">
              Food that respects tradition.
            </h2>
            
            <div className="space-y-6 text-gray-400 text-lg md:text-xl font-medium leading-relaxed font-sans">
              <p>
                From the soil of Tamil Nadu, we bring you more than just sustenance. We bring you integrity.
              </p>
              <p>
                We saw the industry cutting corners. Mass production replacing generational wisdom. Chemicals replacing care. <span className="text-white">We decided to change that.</span>
              </p>
            </div>
            
            <div className="mt-4 p-6 border-l-2 border-red-600/50 bg-red-950/20 rounded-r-2xl">
              <p className="text-gray-300 italic font-medium leading-relaxed">
                "Our promise is simple: If we won't feed it to our own families, we won't sell it to yours."
              </p>
            </div>
          </motion.div>

          {/* Right: Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-7 relative group perspective-1000"
          >
            {/* Soft Glow Behind Image */}
            <div className="absolute inset-0 bg-red-600/20 rounded-[2.5rem] blur-[60px] group-hover:bg-red-600/30 transition-colors duration-700" />
            
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] aspect-[4/3] md:aspect-[16/10] border border-white/5">
              <img
                src="/images/hillside_farm.png"
                alt="Tamil Nadu Farmers"
                className="w-full h-full object-cover transform group-hover:scale-[1.03] transition-transform duration-1000 sepia-[0.2] contrast-125 saturate-110"
              />
              {/* Internal Shadow Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
              
              <div className="absolute bottom-6 left-6 right-6 flex items-center gap-4 text-white">
                 <div className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/10">
                   <MapPin size={20} className="text-red-500" />
                 </div>
                 <div>
                   <p className="font-bold text-sm tracking-widest uppercase">Rooted In</p>
                   <p className="font-black text-xl font-display">Tamil Nadu</p>
                 </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Timeline Section ── */}
      <div className="py-24 md:py-32 relative overflow-hidden bg-[#020202]">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-red-900/10 rounded-full blur-[120px] -z-10 translate-x-1/3 -translate-y-1/3" />
        
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight font-display mb-4">
              Our <span className="text-red-600">Journey</span>
            </h2>
            <p className="text-gray-400 font-medium text-lg">From a local vision to a trusted standard.</p>
          </motion.div>

          <div className="relative pl-8 md:pl-0">
            {/* Vertical Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[2px] md:-translate-x-[1px] bg-gradient-to-b from-transparent via-red-600/60 to-transparent" />

            <div className="space-y-16 md:space-y-24">
              {timeline.map((item, index) => {
                const isEven = index % 2 === 0;
                return (
                  <div key={item.year} className={`relative flex flex-col md:flex-row items-center ${isEven ? 'md:flex-row-reverse' : ''}`}>
                    
                    {/* Center Dot */}
                    <motion.div 
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: '-50px' }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-red-600 shadow-[0_0_15px_rgba(220,38,38,0.8)] -translate-x-[7.5px] md:-translate-x-1/2 z-10" 
                    />
                    
                    {/* Content */}
                    <motion.div 
                      initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-50px' }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className={`ml-8 md:ml-0 md:w-1/2 flex flex-col ${isEven ? 'md:pl-16 md:items-start md:text-left' : 'md:pr-16 md:items-end md:text-right'}`}
                    >
                      <span className="text-red-500 font-black text-6xl md:text-8xl opacity-[0.05] absolute -z-10 -top-8 -left-4 md:left-auto md:right-0 tracking-tighter">
                        {item.year}
                      </span>
                      <h3 className="text-white font-black text-2xl md:text-3xl mb-3 tracking-tight font-display">{item.year} &mdash; {item.title}</h3>
                      <p className="text-gray-400 font-medium leading-relaxed max-w-sm">
                        {item.desc}
                      </p>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ── Trust Section ── */}
      <div className="bg-[#050505] py-24 md:py-32 relative">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-red-900/10 rounded-full blur-[100px] -z-10 -translate-x-1/3 translate-y-1/3" />
        
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <p className="text-red-600 font-bold text-xs tracking-[0.3em] uppercase mb-4">Uncompromising Standards</p>
            <h2 className="text-3xl md:text-5xl lg:text-5xl font-black text-white tracking-tight font-display">
              The Kari King <span className="text-red-600 drop-shadow-[0_0_15px_rgba(220,38,38,0.5)]">Code.</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trustCards.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group relative bg-[#0a0a0a] rounded-[2rem] p-8 border border-white/5 hover:border-white/10 transition-all duration-500 hover:-translate-y-2 overflow-hidden"
              >
                {/* Glow Background on Hover */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                  style={{ background: `radial-gradient(circle at top right, ${card.glow}, transparent 70%)` }}
                />

                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-500 relative z-10`}>
                  <card.icon className="text-white" size={24} />
                </div>
                
                <h3 className="text-white font-black text-xl mb-3 tracking-tight relative z-10 font-display">{card.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed font-medium relative z-10">{card.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
