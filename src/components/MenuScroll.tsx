import React, { useRef } from 'react';
import { motion } from 'motion/react';

const categories = [
  {
    id: 1,
    title: 'Country Chicken',
    subtitle: 'Nattu Kozhi & Broiler',
    image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'Premium Mutton',
    subtitle: 'Fresh Goat Cuts',
    image: 'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'Fresh Catch Fish',
    subtitle: 'Ocean & River',
    image: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 4,
    title: 'Live Crab',
    subtitle: 'Fresh Nandu',
    image: 'https://images.unsplash.com/photo-1559742811-822873691df8?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 5,
    title: 'Organic Eggs',
    subtitle: 'Farm Fresh',
    image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 6,
    title: 'Pure Milk',
    subtitle: 'A2 Cow Milk',
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 7,
    title: 'Rabbit Meat',
    subtitle: 'Premium Niche',
    image: '/images/rabbit_meat.jpg',
  },
  {
    id: 8,
    title: 'Kadai (Quail)',
    subtitle: 'Tender Quail',
    image: 'https://images.unsplash.com/photo-1518492104633-130d0cc84637?q=80&w=800&auto=format&fit=crop',
  },
];

// Duplicate for seamless infinite loop
const doubled = [...categories, ...categories];

const CARD_W = 260;  // px — card width
const GAP    = 20;   // px — gap between cards
// Total width of one full set = (CARD_W + GAP) * categories.length
const STRIP_W = (CARD_W + GAP) * categories.length;

const Card = ({ item, href }: { item: typeof categories[0]; href: string; key?: string }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="group relative flex-none rounded-2xl overflow-hidden cursor-pointer bg-gray-800
      shadow-[0_8px_30px_-8px_rgba(0,0,0,0.25)]
      hover:shadow-[0_20px_50px_-10px_rgba(0,0,0,0.4)]
      transition-shadow duration-400"
    style={{ width: CARD_W, height: 300 }}
  >
    {/* Image */}
    <div
      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
      style={{ backgroundImage: `url(${item.image})` }}
    />
    {/* Gradient */}
    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
    {/* Text */}
    <div className="absolute bottom-0 left-0 right-0 p-5">
      <span className="block text-yellow-400 text-[10px] font-bold tracking-[0.2em] uppercase mb-1 drop-shadow">
        {item.subtitle}
      </span>
      <h3 className="text-white font-black text-lg leading-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
        {item.title}
      </h3>
    </div>
    {/* Order tag */}
    <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-sm rounded-full px-2.5 py-1 
      opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-white/20">
      <span className="text-white text-[10px] font-semibold">Order →</span>
    </div>
  </a>
);

export const MenuScroll = () => {
  const APP_URL = "https://app.kariking.in/";
  const trackRef = useRef<HTMLDivElement>(null);

  return (
    <section className="relative w-full bg-[#FAFAEE] py-12 md:py-16 overflow-hidden">

      {/* Keyframe */}
      <style>{`
        @keyframes scrollLeft {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-${STRIP_W}px); }
        }
        .auto-scroll-track {
          animation: scrollLeft ${categories.length * 4}s linear infinite;
          will-change: transform;
        }
        .auto-scroll-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* ── Centered Header ── */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="text-center px-5 mb-10 md:mb-12"
      >
        <p className="text-red-700 font-bold text-xs tracking-[0.3em] uppercase mb-3">Our Menu</p>
        <h2 className="font-display font-black text-3xl md:text-5xl text-gray-900 tracking-tight leading-[1.1]">
          Our Premium <span className="text-red-700">Selections.</span>
        </h2>
        <p className="mt-3 text-sm md:text-base text-gray-600 font-medium max-w-xl mx-auto">
          Handpicked, farm-fresh, and processed with ultimate hygiene. Tap any card to order.
        </p>
      </motion.div>

      {/* ── Infinite Auto-Scroll Track ── */}
      <div className="relative">
        {/* Edge fade */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 md:w-28 z-10
          bg-gradient-to-r from-[#FAFAEE] to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 md:w-28 z-10
          bg-gradient-to-l from-[#FAFAEE] to-transparent" />

        <div className="overflow-hidden select-none py-3 px-2">
          <div
            ref={trackRef}
            className="auto-scroll-track flex"
            style={{ gap: GAP, width: STRIP_W * 2 }}
          >
            {doubled.map((item, i) => (
              <Card key={`${item.id}-${i}`} item={item} href={APP_URL} />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="text-center mt-8"
      >
        <a
          href={APP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-red-700 to-red-900
            text-white font-bold text-sm px-8 py-4 rounded-full
            shadow-[0_6px_24px_rgba(204,0,0,0.35)]
            hover:shadow-[0_10px_32px_rgba(204,0,0,0.5)]
            hover:scale-105 transition-all duration-300"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
            <line x1="12" y1="18" x2="12.01" y2="18" />
          </svg>
          Order via App
        </a>
      </motion.div>
    </section>
  );
};
