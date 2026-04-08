import React from 'react';
import { motion } from 'motion/react';
import { ShoppingCart, Plus, Star, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTranslation } from 'react-i18next';

export interface ProductCardProps {
  id: string;
  name: string;
  tamilName: string;
  price: string;
  unit: string;
  image: string;
  category: string;
  tag?: string;
  delay?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ name, tamilName, price, unit, image, category, tag, delay = 0 }) => {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.05, y: -10 }}
      className="group relative bg-white rounded-[2.5rem] p-5 border border-brand-dark/5 transition-all duration-500 hover:shadow-[0_40px_80px_-20px_rgba(139,0,0,0.15)] overflow-hidden"
    >
      {/* Glow Effect Overlay */}
      <div className="absolute -inset-1 bg-gradient-to-tr from-brand-red/20 via-transparent to-brand-green/20 opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-700 -z-10" />

      {/* Tag */}
      {tag && (
        <div className="absolute top-8 left-8 z-20 bg-brand-red text-white text-[10px] font-black tracking-widest uppercase px-4 py-1.5 rounded-full shadow-xl">
          {tag}
        </div>
      )}

      {/* Image Container */}
      <div className="relative aspect-square rounded-[2rem] overflow-hidden bg-brand-cream mb-8">
        <motion.img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-125"
          referrerPolicy="no-referrer"
        />
        
        {/* Glass Overlay on Hover */}
        <div className="absolute inset-0 bg-brand-dark/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 backdrop-blur-[2px]" />
        
        {/* Quick Actions */}
        <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-10 group-hover:translate-y-0">
          <button className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-brand-red shadow-2xl hover:bg-brand-red hover:text-white transition-all transform hover:scale-110">
            <Plus size={28} />
          </button>
          <button className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-white border border-white/30 shadow-2xl hover:bg-white hover:text-brand-dark transition-all transform hover:scale-110">
            <Info size={24} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="px-2">
        <div className="flex items-center justify-between mb-2 opacity-60 group-hover:opacity-100 transition-opacity">
          <span className="text-[10px] font-black text-brand-green tracking-widest uppercase">{category}</span>
          <div className="flex items-center gap-1.5">
            <Star size={12} fill="#FFC107" className="text-brand-yellow" />
            <span className="text-xs font-black text-brand-dark">4.9</span>
          </div>
        </div>
        
        <div className="relative overflow-hidden">
          <h3 className="text-2xl font-black text-brand-dark leading-tight group-hover:text-brand-red transition-colors duration-300">
            {name}
          </h3>
          {/* Animated Underline */}
          <div className="h-1 bg-brand-red w-0 group-hover:w-12 transition-all duration-500 mt-1" />
        </div>

        <p className="text-sm font-bold text-brand-dark/40 mt-1 mb-6 tracking-tight opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
          {tamilName}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-brand-dark/5">
          <div className="flex flex-col">
            <span className="text-xs font-bold text-brand-dark/40 uppercase tracking-wider">{t('productCard.price')}</span>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-black text-brand-dark">₹{price}</span>
              <span className="text-xs font-bold text-brand-dark/40">/ {unit}</span>
            </div>
          </div>
          
          <motion.button 
            whileTap={{ scale: 0.9 }}
            className="w-14 h-14 bg-brand-cream rounded-2xl text-brand-dark flex items-center justify-center hover:bg-brand-red hover:text-white transition-all shadow-lg hover:shadow-brand-red/30"
          >
            <ShoppingCart size={24} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};
