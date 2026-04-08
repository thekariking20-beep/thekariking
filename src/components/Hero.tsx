import { useEffect, useRef, useState, useMemo } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import gsap from 'gsap';
import { ArrowRight, Play, Sword } from 'lucide-react'; // Using Sword as a knife slash visual if SVG isn't custom
import { useTranslation } from 'react-i18next';

export const Hero = () => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const logoBoxRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const blastPointRef = useRef<HTMLDivElement>(null);
  const knife1Ref = useRef<HTMLDivElement>(null);
  const knife2Ref = useRef<HTMLDivElement>(null);
  const massBgRef = useRef<HTMLDivElement>(null);
  
  const liveAnimalsRef = useRef<(HTMLImageElement | null)[]>([]);
  const meatAnimalsRef = useRef<(HTMLImageElement | null)[]>([]);
  const particlesRef = useRef<(HTMLDivElement | null)[]>([]);

  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
  const isMobile = windowSize.width < 768 && windowSize.width > 0;

  useEffect(() => {
    const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 40 particles for the "MASS" background blast
  const particles = useMemo(() => {
    return Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: (Math.random() - 0.5) * 200, 
      y: (Math.random() - 0.5) * 200,
      size: Math.random() * 8 + 4,
    }));
  }, []);

  useEffect(() => {
    // 🔥 ROBUST UI HIDER: Force hide nav and chat widget globally via CSS during animation
    const style = document.createElement('style');
    style.innerHTML = `nav, header, [class*="fixed"] { display: none !important; }`;
    document.head.appendChild(style);
    
    // Bring them back exactly when the final CTA reveals
    const timer = setTimeout(() => {
      style.innerHTML = `nav, header, [class*="fixed"] { opacity: 0; animation: fadeInUI 1s forwards; } @keyframes fadeInUI { to { opacity: 1; } }`;
      setTimeout(() => style.remove(), 1000);
    }, 4500);

    return () => {
      clearTimeout(timer);
      if (document.head.contains(style)) document.head.removeChild(style);
    };
  }, []);

  useEffect(() => {
    if (!sectionRef.current || windowSize.width === 0) return;

    let ctx = gsap.context(() => {
      // Common config
      gsap.set([logoBoxRef.current, blastPointRef.current, massBgRef.current], { scale: 0, opacity: 0 });
      gsap.set(ctaRef.current, { opacity: 0, y: 50 });
      gsap.set([knife1Ref.current, knife2Ref.current], { x: -1000, y: -1000, scale: 2, opacity: 0 });
      gsap.set(particlesRef.current, { opacity: 0, x: 0, y: 0, scale: 0 });

      const tl = gsap.timeline();

      if (isMobile) {
        gsap.set(liveAnimalsRef.current, { opacity: 0 });
        gsap.set(meatAnimalsRef.current, { opacity: 0 });
        tl.to(bgRef.current, { background: "radial-gradient(circle at center, #8B0000 0%, #000000 100%)", duration: 1 })
          .to(logoBoxRef.current, { scale: 1, opacity: 1, duration: 1, ease: 'back.out(1.5)' }, 0.5)
          .to(ctaRef.current, { opacity: 1, y: 0, duration: 0.5 }, 1.5);
      } else {
        // --- 🎬 MASS ACTION SEQUENCE ---
        gsap.set(bgRef.current, { background: "#000000" });
        gsap.set(liveAnimalsRef.current, { opacity: 1 });
        gsap.set(meatAnimalsRef.current, { opacity: 0, scale: 0.5 });
        
        // Dark atmosphere setup - strict dark black
        tl.to(bgRef.current, { 
          background: "#000000", 
          duration: 1
        }, 0);

        // 🔥 SCENE 1: Animals run to center from edges (0s - 2.5s)
        liveAnimalsRef.current.forEach((el, index) => {
          if (!el) return;
          const angle = (index / 6) * Math.PI * 2;
          const startDistance = 1500;
          const startX = Math.cos(angle) * startDistance;
          const startY = Math.sin(angle) * startDistance;
          
          const endRadius = 160;

          // By using expo.out, they zoom in initially and then slowly gather in a ring, NOT overlapping at 0,0!
          tl.fromTo(el, 
            { x: startX, y: startY, scale: 2 },
            { 
              x: Math.cos(angle) * endRadius, 
              y: Math.sin(angle) * endRadius, 
              scale: 0.6, 
              duration: 2.5, 
              ease: "expo.out",
            },
            0
          );
        });

        // 🔥 SCENE 2: The Dramatic Pause & Dual Cleaver Chop (3.0s - 3.2s)
        // Knife 1: Top-Left to Bottom-Right
        tl.fromTo(knife1Ref.current, {
           opacity: 1, x: -600, y: -600, rotation: 50
        }, {
           x: 600, y: 600,
           duration: 0.25, ease: "power2.in"
        }, 3.0);
        
        // Knife 2: Top-Right to Bottom-Left
        tl.fromTo(knife2Ref.current, {
           opacity: 1, x: 600, y: -600, rotation: -50
        }, {
           x: -600, y: 600,
           duration: 0.25, ease: "power2.in"
        }, 3.0);

        // Hide weapons after strike
        tl.set([knife1Ref.current, knife2Ref.current], { opacity: 0 }, 3.3);

        // 🔥 SCENE 3: The Blast & Meat Transform (3.2s - 4.2s)
        // Instant hide live, blast meat outwards right as the knives cross the center!
        tl.set(liveAnimalsRef.current, { opacity: 0 }, 3.2);
        
        // Massive flash
        tl.fromTo(blastPointRef.current, 
          { scale: 0, opacity: 1 }, 
          { scale: 20, opacity: 0, duration: 0.8, ease: "expo.out" }, 
          3.2
        );

        // Meat pieces blast outward then collapse
        meatAnimalsRef.current.forEach((el, index) => {
          if (!el) return;
          const angle = (index / 6) * Math.PI * 2;
          
          // Dynamite-tight blast radius! Keeps meat completely visible on all screens.
          const blastRadius = windowSize.width < 768 ? 150 : 280; 
          
          tl.set(el, { x: 0, y: 0, opacity: 1, scale: 0.5, rotation: 0 }, 3.2);
          tl.to(el,
            { 
              x: Math.cos(angle) * blastRadius, 
              y: Math.sin(angle) * blastRadius, 
              rotation: 180,
              scale: 1.2,
              duration: 0.4, 
              ease: "expo.out"
            },
            3.2
          );

          // Collapse back to zero
          tl.to(el, {
            x: 0, y: 0, scale: 0, opacity: 0, rotation: 720,
            duration: 0.8, ease: "power4.in"
          }, 3.6);
        });

        // 🔥 SCENE 4: Epic Mass Background + Logo Reveal (4.5s onwards)
        tl.to(massBgRef.current, {
          scale: 1, opacity: 1, duration: 0.2, ease: "bounce.out"
        }, 4.5);

        // Explode Mass Particles
        particlesRef.current.forEach((p) => {
          if (!p) return;
          tl.to(p, {
            x: (Math.random() - 0.5) * windowSize.width * 1.5,
            y: (Math.random() - 0.5) * windowSize.height * 1.5,
            scale: Math.random() * 3,
            opacity: 0,
            duration: 1.5 + Math.random(),
            ease: "expo.out"
          }, 4.5);
        });

        tl.to(bgRef.current, { 
          background: "radial-gradient(circle at center, #FF0000 0%, #4A0000 40%, #000000 100%)", 
          duration: 0.5 
        }, 4.5);

        // The exact moment the user's logo bangs into the screen
        tl.to(logoBoxRef.current, {
          scale: 1, opacity: 1, filter: "brightness(2) blur(0px)",
          duration: 0.3, ease: "power4.out"
        }, 4.5);
        
        tl.to(logoBoxRef.current, {
           filter: "brightness(1)",
           duration: 1
        }, 4.7);

        // Premium Typing / Mask Reveal for Side Texts
        tl.fromTo(".side-text-left", 
          { clipPath: "inset(0 100% 0 0)", opacity: 0, x: -20 },
          { clipPath: "inset(0 0% 0 0)", opacity: 1, x: 0, duration: 1.2, stagger: 0.3, ease: "power3.out" }, 
          4.8
        );
        tl.fromTo(".side-text-right", 
          { clipPath: "inset(0 100% 0 0)", opacity: 0, x: 20 },
          { clipPath: "inset(0 0% 0 0)", opacity: 1, x: 0, duration: 1.2, stagger: 0.3, ease: "power3.out" }, 
          4.8
        );

        // Final Settle + CTAs + Reveal UI back
        tl.to(ctaRef.current, { opacity: 1, y: 0, duration: 0.8, ease: "back.out(1.5)" }, 5.5);
        tl.to("nav, .fixed", { opacity: 1, pointerEvents: "auto", duration: 1 }, 5.5);
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [isMobile, windowSize.width]);

  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, -50]);

  // 6 Entity Pairs for the complete mass blast sequence
  // Critical Fix: mix-blend-screen drops black background generated by AI, making it perfectly glowing and translucent!
  const entityPairs = [
    { live: '/images/live_fish.png', meat: '/images/fish.png', alt: 'Fish', size: 'w-48 h-48', delay: 0 },
    { live: '/images/live_crab.png', meat: '/images/crab.png', alt: 'Crab', size: 'w-44 h-44', delay: 0.1 },
    { live: '/images/live_goat.png', meat: '/images/goat.png', alt: 'Goat', size: 'w-56 h-56', delay: 0.2 },
    { live: '/images/live_chicken.png', meat: '/images/chicken.png', alt: 'Chicken', size: 'w-52 h-52', delay: 0.3 },
    { live: '/images/live_rabbit.png', meat: '/images/rabbit.png', alt: 'Rabbit', size: 'w-48 h-48', delay: 0.4 },
    { live: '/images/live_horse.png', meat: '/images/horse.png', alt: 'Horse', size: 'w-56 h-56', delay: 0.5 }
  ];

  return (
    <section 
      ref={sectionRef} 
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black px-6 perspective-1000"
      style={{ willChange: "transform, opacity, filter" }}
    >
      <div 
        ref={bgRef} 
        className="absolute inset-0 -z-50 w-full h-full transition-colors"
      />

      {/* Floating Halal Badge (Below Order Now button) */}
      <div className="absolute top-24 right-6 md:top-28 md:right-12 z-50 flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-white rounded-full overflow-hidden shadow-[0_4px_20px_rgba(255,255,255,0.15)] ring-2 ring-white/20">
        <img 
          src="/images/halal.jpg" 
          alt="Halal Certified" 
          className="w-[120%] h-[120%] object-cover scale-[1.2]" 
        />
      </div>

      {/* Extreme Mass Fire Background hidden until Logo Reveal */}
      <div ref={massBgRef} className="absolute inset-0 -z-40 w-full h-full flex items-center justify-center mix-blend-screen opacity-0 pointer-events-none">
        <div className="absolute inset-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-yellow-500/40 via-red-600/20 to-transparent blur-3xl animate-pulse" />
        <div className="absolute w-[150vw] h-[150vw] bg-[conic-gradient(from_90deg_at_50%_50%,#000000_0%,#8B0000_50%,#000000_100%)] blur-2xl animate-[spin_10s_linear_infinite]" />
      </div>

      {/* Blast Particles hidden in center initially */}
      <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none mix-blend-screen">
        {particles.map((p, i) => (
          <div
            key={`part-${i}`}
            ref={(el) => particlesRef.current[i] = el}
            className="absolute rounded-full bg-white shadow-[0_0_20px_#fff,0_0_40px_#ffeb3b]"
            style={{ width: p.size, height: p.size }}
          />
        ))}
      </div>

      <div ref={containerRef} className="relative z-20 w-full max-w-7xl mx-auto flex flex-col items-center justify-center pt-24 min-h-[70vh]">
        
        {/* The Action Wrapper */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          
          {/* Live Animals - using mix-blend-screen to remove their black AI generated backgrounds! */}
          {entityPairs.map((animal, i) => (
            <img
              key={`live-${i}`}
              ref={(el) => liveAnimalsRef.current[i] = el}
              src={animal.live}
              alt={`Live ${animal.alt}`}
              className={`absolute object-contain mix-blend-screen ${animal.size}`}
              style={{ willChange: "transform, opacity" }}
            />
          ))}

          {/* Epic Dual Anime Flash Slash - Real SVG Cleavers crossing */}
          <div ref={knife1Ref} className="absolute z-50 text-white drop-shadow-[0_0_20px_rgba(255,255,255,1)] pointer-events-none opacity-0">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-96 h-96 -scale-x-100 text-gray-200">
               <path strokeLinecap="round" strokeLinejoin="round" d="M7 21v-6m0 0V5a2 2 0 012-2h6.5l3.5 3.5V15a2 2 0 01-2 2H7z" fill="url(#knifeGrad1)" />
               <defs><linearGradient id="knifeGrad1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#ffffff" /><stop offset="100%" stopColor="#444444" /></linearGradient></defs>
            </svg>
          </div>
          <div ref={knife2Ref} className="absolute z-50 text-white drop-shadow-[0_0_20px_rgba(255,255,255,1)] pointer-events-none opacity-0">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-96 h-96 text-gray-200">
               <path strokeLinecap="round" strokeLinejoin="round" d="M7 21v-6m0 0V5a2 2 0 012-2h6.5l3.5 3.5V15a2 2 0 01-2 2H7z" fill="url(#knifeGrad2)" />
               <defs><linearGradient id="knifeGrad2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#ffffff" /><stop offset="100%" stopColor="#444444" /></linearGradient></defs>
            </svg>
          </div>

          {/* The Collision Point Blast Flash */}
          <div 
            ref={blastPointRef}
            className="absolute inset-0 m-auto w-10 h-10 rounded-full bg-white opacity-0 -z-10 mix-blend-screen shadow-[0_0_100px_rgba(255,255,255,1)]"
          />

          {/* Meat Cut Forms - using mix-blend-screen to fake transparency! */}
          {entityPairs.map((animal, i) => (
            <img
              key={`meat-${i}`}
              ref={(el) => meatAnimalsRef.current[i] = el}
              src={animal.meat}
              alt={`Meat ${animal.alt}`}
              className={`absolute object-contain mix-blend-screen ${animal.size}`}
              style={{ willChange: "transform, opacity" }}
            />
          ))}
        </div>

        {/* The Signature Logo Wrapper */}
        <motion.div 
          ref={logoBoxRef}
          style={{ y: y1 }}
          className="relative flex flex-col items-center justify-center z-40 group"
        >
          <div className="absolute inset-0 w-full h-full scale-[1.5] bg-red-600 rounded-full opacity-0 blur-[80px] group-hover:opacity-40 transition-opacity duration-700 -z-10" />

          <motion.img 
            src="/images/logo.png" 
            alt="Kari King Master Logo" 
            className="w-[340px] h-[340px] md:w-[600px] md:h-[600px] object-contain mix-blend-screen drop-shadow-[0_0_80px_rgba(255,215,0,0.6)] z-20"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
          />

          {/* Premium Left Side Typography */}
          <div className="hidden lg:flex absolute left-[-400px] top-1/2 -translate-y-1/2 flex-col items-start z-10 w-[350px] gap-8">
            {[
              t('hero.leftText1'),
              t('hero.leftText2'),
              t('hero.leftText3')
            ].map((text, i) => (
              <div key={i} className="side-text-left flex items-center gap-4">
                <div className="w-1.5 h-1.5 rounded-full bg-red-600 shadow-[0_0_10px_rgba(220,38,38,0.8)]" />
                <p className="font-sans font-bold text-white/90 text-lg tracking-[0.2em] uppercase leading-none drop-shadow-md">
                  {text}
                </p>
              </div>
            ))}
          </div>

          {/* Premium Right Side Typography */}
          <div className="hidden lg:flex absolute right-[-400px] top-1/2 -translate-y-1/2 flex-col items-end z-10 w-[350px] gap-8 text-right">
            {[
              t('hero.rightText1'),
              t('hero.rightText2'),
              t('hero.rightText3')
            ].map((text, i) => (
              <div key={i} className="side-text-right flex items-center gap-4 flex-row-reverse">
                <div className="w-1.5 h-1.5 rounded-full bg-red-600 shadow-[0_0_10px_rgba(220,38,38,0.8)]" />
                <p className="font-sans font-bold text-white/90 text-lg tracking-[0.2em] uppercase leading-none drop-shadow-md">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Epic Final CTA Reveal */}
      <div 
        ref={ctaRef}
        className="relative z-50 mt-16 flex flex-col sm:flex-row items-center justify-center gap-6"
      >
        <a 
          href="https://app.kariking.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gradient-to-r from-red-600 to-red-900 hover:from-red-500 hover:to-red-700 text-white flex items-center gap-4 px-12 py-5 text-lg shadow-[0_20px_40px_rgba(255,0,0,0.4)] border border-red-500/50 group overflow-hidden transition-all hover:scale-105 skew-x-[-10deg]"
        >
          <span className="relative z-10 font-black uppercase tracking-[0.2em] skew-x-[10deg]">{t('hero.cta')}</span>
          <ArrowRight size={24} className="relative z-10 group-hover:translate-x-3 transition-transform skew-x-[10deg]" />
        </a>
      </div>
    </section>
  );
};
