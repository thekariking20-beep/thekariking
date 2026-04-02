import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ProductGrid } from './ProductGrid';
import { cn } from '@/lib/utils';

const categories = [
  { id: 'all', name: 'All Products', tamil: 'அனைத்தும்' },
  { id: 'chicken', name: 'Chicken', tamil: 'கோழி' },
  { id: 'mutton', name: 'Mutton', tamil: 'ஆடு' },
  { id: 'fish', name: 'Fish & Crab', tamil: 'மீன் & நண்டு' },
  { id: 'dairy', name: 'Eggs & Milk', tamil: 'முட்டை & பால்' },
];

const products = [
  {
    id: '1',
    name: 'Country Chicken',
    tamilName: 'நாட்டுக்கோழி',
    price: '450',
    unit: 'kg',
    category: 'chicken',
    tag: 'Bestseller',
    image: 'https://picsum.photos/seed/chicken/600/600',
  },
  {
    id: '2',
    name: 'Premium Mutton',
    tamilName: 'ஆட்டுக்கறி',
    price: '850',
    unit: 'kg',
    category: 'mutton',
    tag: 'Fresh',
    image: 'https://picsum.photos/seed/mutton/600/600',
  },
  {
    id: '3',
    name: 'Seer Fish',
    tamilName: 'வஞ்சரம் மீன்',
    price: '1200',
    unit: 'kg',
    category: 'fish',
    tag: 'Premium',
    image: 'https://picsum.photos/seed/fish/600/600',
  },
  {
    id: '4',
    name: 'Blue Crab',
    tamilName: 'நீல நண்டு',
    price: '650',
    unit: 'kg',
    category: 'fish',
    image: 'https://picsum.photos/seed/crab/600/600',
  },
  {
    id: '5',
    name: 'Organic Eggs',
    tamilName: 'நாட்டுக்கோழி முட்டை',
    price: '120',
    unit: '10 pcs',
    category: 'dairy',
    image: 'https://picsum.photos/seed/eggs/600/600',
  },
  {
    id: '6',
    name: 'Pure Cow Milk',
    tamilName: 'பசும்பால்',
    price: '65',
    unit: 'Litre',
    category: 'dairy',
    image: 'https://picsum.photos/seed/milk/600/600',
  },
];

export const Categories = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <section id="products" className="py-24 px-6 bg-brand-cream/50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="flex flex-col gap-4">
            <span className="text-brand-green font-black tracking-widest uppercase text-sm">Our Menu</span>
            <h2 className="text-4xl md:text-6xl font-black text-brand-dark leading-tight">
              Explore Our <br />
              <span className="text-gradient">Fresh Categories</span>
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
            View Full Menu
          </button>
        </div>
      </div>
    </section>
  );
};
