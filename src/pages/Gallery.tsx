import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Gallery() {
  const { t } = useTranslation();

  React.useEffect(() => {
    document.title = "Kari King Gallery – Fresh & Hygienic Meat";
  }, []);

  const galleryItems = [
    // Chicken
    { id: 1, src: '/images/gallery/nattu_kozhili.jpeg', category: 'chicken', label: t('gallery.items.i1') },
    { id: 2, src: '/images/gallery/chicken.jpeg', category: 'chicken', label: t('gallery.items.i2') },
    { id: 3, src: '/images/gallery/breast_meat.jpeg', category: 'chicken', label: t('gallery.items.i3') },
    { id: 4, src: '/images/gallery/chicken_legs.jpeg', category: 'chicken', label: t('gallery.items.i4') },
    // Mutton
    { id: 5, src: '/images/gallery/mutton_boneless.png', category: 'mutton', label: t('gallery.items.i5') },
    // Fish
    { id: 6, src: '/images/gallery/fish_new.jpeg', category: 'fish', label: t('gallery.items.i6') },
    { id: 7, src: '/images/gallery/fish1.jpeg', category: 'fish', label: t('gallery.items.i7') },
    { id: 8, src: '/images/gallery/fish2.jpeg', category: 'fish', label: t('gallery.items.i8') },
    // Crab
    { id: 9, src: '/images/gallery/crab_new.jpeg', category: 'crab', label: t('gallery.items.i9') },
    // Eggs (kept one original to preserve category)
    { id: 10, src: '/images/gallery/eggs_new.jpg', category: 'eggs', label: t('gallery.items.i10') },
    // Exotic
    { id: 11, src: '/images/gallery/quail_1.jpeg', category: 'exotic', label: t('gallery.items.i11') },
    { id: 12, src: '/images/gallery/quail_2.jpeg', category: 'exotic', label: t('gallery.items.i12') },
    { id: 13, src: '/images/gallery/vaan_kozhi.jpeg', category: 'exotic', label: t('gallery.items.i13') },
    { id: 14, src: '/images/gallery/squid.jpeg', category: 'exotic', label: t('gallery.items.i14') }
  ];

  const categoriesMap: { [key: string]: string } = {
    'all': t('gallery.filters.all'),
    'chicken': t('gallery.filters.chicken'),
    'mutton': t('gallery.filters.mutton'),
    'fish': t('gallery.filters.fish'),
    'crab': t('gallery.filters.crab'),
    'eggs': t('gallery.filters.eggs'),
    'exotic': t('gallery.filters.exotic')
  };

  const categories = Object.keys(categoriesMap);

  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const filtered = activeFilter === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter);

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
            {t('gallery.heroTag')}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight leading-[0.95] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]"
          >
            {t('gallery.heroTitle')}
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-24 h-1 bg-gradient-to-r from-red-600 to-yellow-500 mx-auto mt-6 rounded-full origin-left"
          />
        </div>
      </div>

      {/* ── CSS Rotated Trust Banner ── */}
      <div className="w-full max-w-screen-lg mx-auto px-4 sm:px-6 py-10 flex justify-center">
        {/* Parent establishes the target horizontal aspect ratio */}
        <div 
          className="relative w-full rounded-[1xl] md:rounded-[2rem] shadow-[0_0_50px_rgba(220,38,38,0.12)] border border-white/10 group cursor-pointer bg-white/5 flex items-center justify-center overflow-hidden"
          style={{ aspectRatio: '1024/318' }}
          onClick={() => setLightboxImage('/images/gallery/brochure.jpg')}
        >
          {/* Square aspect-ratio hack based on 100% width to grant the image rotation space */}
          <div className="absolute w-[100%] aspect-square flex items-center justify-center">
            <motion.img 
              src="/images/gallery/brochure.jpg" 
              alt="Premium Promotional Banner"
              initial={{ rotate: 10, scale: 0.7, opacity: 0 }}
              animate={{ rotate: 90, scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, type: 'spring', bounce: 0.4 }}
              className="w-full h-full object-contain origin-center transition-all duration-700 group-hover:scale-[1.03]"
            />
          </div>
          
          {/* Subtle shine overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-10" />
        </div>
      </div>

      {/* ── Category Filter Pills ── */}
      <div className="sticky top-14 md:top-16 z-50 bg-black/80 backdrop-blur-xl border-b border-white/5 py-4">
        <div className="max-w-screen-2xl mx-auto px-4 md:px-6 flex items-center justify-center gap-2 md:gap-3 flex-wrap">
          {categories.map((catKey) => (
            <button
              key={catKey}
              onClick={() => setActiveFilter(catKey)}
              className={`
                px-4 md:px-6 py-2.5 md:py-2.5 rounded-full text-xs md:text-sm font-bold tracking-wider uppercase transition-all duration-300
                ${activeFilter === catKey
                  ? 'bg-gradient-to-r from-red-600 to-red-800 text-white shadow-[0_0_20px_rgba(220,38,38,0.4)]'
                  : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white border border-white/10'
                }
              `}
            >
              {categoriesMap[catKey]}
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
                      {categoriesMap[item.category]}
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
