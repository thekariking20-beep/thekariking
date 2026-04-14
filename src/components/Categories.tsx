import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ProductGrid } from './ProductGrid';
import { cn } from '@/lib/utils';
import { useTranslation } from 'react-i18next';

export const Categories = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const { t } = useTranslation();

  const categories = [
    { id: 'all', name: t('categoriesList.all'), tamil: t('categoriesList.allTamil') },
    { id: 'chicken', name: t('categoriesList.chicken'), tamil: t('categoriesList.chickenTamil') },
    { id: 'mutton', name: t('categoriesList.mutton'), tamil: t('categoriesList.muttonTamil') },
    { id: 'fish', name: t('categoriesList.fish'), tamil: t('categoriesList.fishTamil') },
    { id: 'dairy', name: t('categoriesList.dairy'), tamil: t('categoriesList.dairyTamil') },
  ];

  const products = [
    {
      id: '1',
      name: t('categoriesList.p1_name'),
      tamilName: t('categoriesList.p1_tamil'),
      price: '450',
      unit: 'kg',
      category: 'chicken',
      tag: t('categoriesList.p1_tag'),
      image: '/images/roaster.jpg',
    },
    {
      id: '2',
      name: t('categoriesList.p2_name'),
      tamilName: t('categoriesList.p2_tamil'),
      price: '850',
      unit: 'kg',
      category: 'mutton',
      tag: t('categoriesList.p2_tag'),
      image: '/images/mutton_meat.png',
    },
    {
      id: '3',
      name: t('categoriesList.p3_name'),
      tamilName: t('categoriesList.p3_tamil'),
      price: '1200',
      unit: 'kg',
      category: 'fish',
      tag: t('categoriesList.p3_tag'),
      image: '/images/fish.jpg',
    },
    {
      id: '4',
      name: t('categoriesList.p4_name'),
      tamilName: t('categoriesList.p4_tamil'),
      price: '650',
      unit: 'kg',
      category: 'fish',
      image: '/images/crabs.jpg',
    },
    {
      id: '5',
      name: t('categoriesList.p5_name'),
      tamilName: t('categoriesList.p5_tamil'),
      price: '120',
      unit: '10 pcs',
      category: 'dairy',
      image: '/images/Egg.jpeg',
    },
    {
      id: '6',
      name: t('categoriesList.p6_name'),
      tamilName: t('categoriesList.p6_tamil'),
      price: '65',
      unit: 'Litre',
      category: 'dairy',
      image: '/images/goat_milk_new.png',
    },
    {
      id: '10',
      name: t('categoriesList.p10_name'),
      tamilName: t('categoriesList.p10_tamil'),
      price: '80',
      unit: 'Litre',
      category: 'dairy',
      image: '/images/cow_milk_new.png',
    },
    {
      id: '7',
      name: t('categoriesList.p7_name'),
      tamilName: t('categoriesList.p7_tamil'),
      price: '800',
      unit: 'kg',
      category: 'chicken',
      tag: t('categoriesList.p7_tag'),
      image: '/images/kadaknath_chicken_meat.jpg',
    },
    {
      id: '8',
      name: t('categoriesList.p8_name'),
      tamilName: t('categoriesList.p8_tamil'),
      price: '550',
      unit: 'kg',
      category: 'chicken',
      image: '/images/duck.jpg',
    },
    {
      id: '9',
      name: t('categoriesList.p9_name'),
      tamilName: t('categoriesList.p9_tamil'),
      price: '150',
      unit: '10 pcs',
      category: 'dairy',
      image: '/images/quail_eggs.jpg',
    }
  ];

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <section id="products" className="py-24 px-6 bg-brand-cream/50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="flex flex-col gap-4">
            <span className="text-brand-green font-black tracking-widest uppercase text-sm">{t('categoriesList.tag')}</span>
            <h2 className="text-4xl md:text-6xl font-black text-brand-dark leading-tight">
              {t('categoriesList.title1')} <br />
              <span className="text-gradient">{t('categoriesList.title2')}</span>
            </h2>
          </div>
          
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  'px-6 py-3 rounded-2xl font-bold text-sm transition-all duration-300 whitespace-nowrap',
                  activeCategory === cat.id 
                    ? 'bg-brand-red text-white shadow-lg shadow-brand-red/20 scale-105' 
                    : 'bg-white text-brand-dark/60 hover:bg-brand-red/5'
                )}
              >
                <div className="flex flex-col items-center">
                  <span>{cat.name}</span>
                  <span className="text-[10px] opacity-60 font-medium">{cat.tamil}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <ProductGrid products={filteredProducts} />

        {/* View All CTA */}
        <div className="mt-16 text-center">
          <button className="btn-secondary px-12">
            {t('categoriesList.viewAll')}
          </button>
        </div>
      </div>
    </section>
  );
};

