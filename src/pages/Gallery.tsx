import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

const galleryItems = [
  // Chicken
  { id: 1, src: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?q=80&w=800&auto=format&fit=crop', category: 'chicken', label: 'Fresh Chicken Cuts' },
  { id: 2, src: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?q=80&w=800&auto=format&fit=crop', category: 'chicken', label: 'Country Chicken' },
  { id: 3, src: 'https://images.unsplash.com/photo-1501200291289-c5a76c232e5f?q=80&w=800&auto=format&fit=crop', category: 'chicken', label: 'Free Range Hen' },
  // Mutton
  { id: 4, src: 'https://images.unsplash.com/photo-1603048297172-c92544798d5e?q=80&w=800&auto=format&fit=crop', category: 'mutton', label: 'Premium Goat Cuts' },
  { id: 5, src: 'https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?q=80&w=800&auto=format&fit=crop', category: 'mutton', label: 'Fresh Mutton' },
  // Fish
  { id: 6, src: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?q=80&w=800&auto=format&fit=crop', category: 'fish', label: 'River Fish' },
  { id: 7, src: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=800&auto=format&fit=crop', category: 'fish', label: 'Fresh Catch of the Day' },
  { id: 8, src: 'https://images.unsplash.com/photo-1498654200943-1088dd4438ae?q=80&w=800&auto=format&fit=crop', category: 'fish', label: 'Ocean Fresh' },
  // Crab
  { id: 9, src: 'https://images.unsplash.com/photo-1559742811-822873691df8?q=80&w=800&auto=format&fit=crop', category: 'crab', label: 'Live Nandu' },
  { id: 10, src: 'https://images.unsplash.com/photo-1510130113356-d26bb6e20365?q=80&w=800&auto=format&fit=crop', category: 'crab', label: 'Fresh Crab' },
  // Eggs
  { id: 11, src: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?q=80&w=800&auto=format&fit=crop', category: 'eggs', label: 'Organic Farm Eggs' },
  { id: 12, src: 'https://images.unsplash.com/photo-1569288052389-dac9b0ac9eac?q=80&w=800&auto=format&fit=crop', category: 'eggs', label: 'Country Eggs' },
];

const categories = ['All', 'Chicken', 'Mutton', 'Fish', 'Crab', 'Eggs'];

import React from 'react';

export default function Gallery() {
  React.useEffect(() => {
    document.title = "Kari King Gallery – Fresh & Hygienic Meat";
  }, []);
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const filtered = activeFilter === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter.toLowerCase());

  const closeLightbox = useCallback(() => setLightboxImage(null), []);

  return (
    <section className="min-h-screen bg-black">
      {/* ── Hero Banner ── */}
      <div className="relative h-[40vh] md:h-[55vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?q=80&w=1600&auto=format&fit=crop)',
            filter: 'brightness(0.3)',
          }}
        />
        <div className="relative z-10 text-center px-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-yellow-400 font-bold text-sm tracking-[0.3em] uppercase mb-4 drop-shadow-md"
          >
            Visual Experience
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight leading-[0.95] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]"
          >
            Our Gallery
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-24 h-1 bg-gradient-to-r from-red-600 to-yellow-500 mx-auto mt-6 rounded-full origin-left"
          />
        </div>
      </div>

      {/* ── Category Filter Pills ── */}
      <div className="sticky top-14 md:top-16 z-50 bg-black/80 backdrop-blur-xl border-b border-white/5 py-4">
        <div className="max-w-screen-2xl mx-auto px-4 md:px-6 flex items-center justify-center gap-2 md:gap-3 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`
                px-4 md:px-6 py-2.5 md:py-2.5 rounded-full text-xs md:text-sm font-bold tracking-wider uppercase transition-all duration-300
                ${activeFilter === cat
                  ? 'bg-gradient-to-r from-red-600 to-red-800 text-white shadow-[0_0_20px_rgba(220,38,38,0.4)]'
                  : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white border border-white/10'
                }
              `}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* ── Masonry Grid ── */}
      <div className="max-w-screen-2xl mx-auto px-4 md:px-6 py-10 md:py-16">
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5 [column-fill:_balance]"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="relative mb-5 break-inside-avoid group cursor-pointer rounded-2xl overflow-hidden"
                onClick={() => setLightboxImage(item.src)}
              >
                <img
                  src={item.src}
                  alt={item.label}
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4 md:p-6">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-yellow-400 text-xs font-bold tracking-widest uppercase drop-shadow-md">
                      {item.category}
                    </span>
                    <h3 className="text-white font-black text-xl md:text-2xl mt-1 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">{item.label}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-6 cursor-zoom-out"
            onClick={closeLightbox}
          >
            <button
              className="absolute top-4 right-4 md:top-8 md:right-8 w-12 h-12 flex items-center justify-center bg-white/10 rounded-full text-white/80 hover:text-white hover:bg-white/20 transition-all z-10"
              onClick={(e) => { e.stopPropagation(); closeLightbox(); }}
            >
              <X size={24} />
            </button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              src={lightboxImage}
              alt="Gallery fullscreen"
              className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
