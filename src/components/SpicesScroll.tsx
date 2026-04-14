import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';

const spicesList = [
  { id: 1, image: '/images/Biriyani_Masala.jpeg' },
  { id: 2, image: '/images/Garam_Powder.jpeg' },
  { id: 3, image: '/images/Muttai_Kolambu_masala.jpeg' },
  { id: 4, image: '/images/Mutton_masala.jpeg' },
  { id: 5, image: '/images/Nattu_Kozhli_kolambu_masala.jpeg' },
  { id: 6, image: '/images/Chilli_Powder.jpeg' },
  { id: 7, image: '/images/Corriander_Powder.jpeg' },
  { id: 8, image: '/images/Turmeric_Powder.jpeg' },
  { id: 9, image: '/images/Pepper_Powder.jpeg' },
  { id: 10, image: '/images/Ginger_Garlic_Paste.jpeg' },
  { id: 11, image: '/images/Tomato_Pickle.jpeg' },
  { id: 12, image: '/images/Garlic_Pickle.jpeg' },
  { id: 13, image: '/images/Mango_pickle.jpeg' },
  { id: 14, image: '/images/Lemon_pickle.jpeg' },
  { id: 15, image: '/images/Gooesberry_pickle.jpeg' },
];

// Duplicate for seamless infinite loop
const doubled = [...spicesList, ...spicesList];

const CARD_W = 260;  // px — card width
const GAP    = 20;   // px — gap between cards
const STRIP_W = (CARD_W + GAP) * spicesList.length;

const Card = ({ item, href, t }: { item: typeof spicesList[0]; href: string; t: any; key?: string }) => (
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
        {t(`spices.s${item.id}_sub`)}
      </span>
      <h3 className="text-white font-black text-lg leading-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
        {t(`spices.s${item.id}_title`)}
      </h3>
    </div>
    {/* Order tag */}
    <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-sm rounded-full px-2.5 py-1 
      opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-white/20">
      <span className="text-white text-[10px] font-semibold">{t('menu.orderTag')}</span>
    </div>
  </a>
);

export const SpicesScroll = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { t } = useTranslation();

  return (
    <section className="relative w-full py-12 md:py-20 bg-gradient-to-b from-orange-50 to-amber-50/50 overflow-hidden">
      {/* Title */}
      <div className="text-center px-4 mb-10 md:mb-14">
        <h2 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tight drop-shadow-sm font-display leading-[1.1]">
          {t('menu.title3')} <span className="text-amber-600">{t('menu.title4')}</span>
        </h2>
        <p className="mt-3 md:mt-4 text-sm md:text-base text-gray-600 font-medium max-w-lg mx-auto">
          {t('menu.subtitle2')}
        </p>
      </div>

      {/* Scrolling Strip */}
      <div ref={containerRef} className="relative w-full overflow-hidden flex select-none touch-pan-y group">
        <motion.div
          className="flex flex-nowrap"
          style={{ gap: GAP, paddingLeft: GAP }}
          animate={{ x: [0, -STRIP_W] }}
          transition={{
            duration: 50, // Even slower duration for more items
            ease: 'linear',
            repeat: Infinity,
            repeatType: 'loop',
          }}
        >
          {doubled.map((item, index) => (
            <Card 
              key={`${item.id}-${index}`} 
              item={item} 
              href="https://app.kariking.in/"
              t={t}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};
