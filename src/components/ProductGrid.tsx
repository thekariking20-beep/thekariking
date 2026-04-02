import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ProductCard, ProductCardProps } from './ProductCard';

interface ProductGridProps {
  products: ProductCardProps[];
  className?: string;
}

export const ProductGrid: React.FC<ProductGridProps> = ({ products, className }) => {
  return (
    <motion.div 
      layout
      className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 ${className}`}
    >
      <AnimatePresence mode="popLayout">
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            {...product}
            delay={index * 0.1}
          />
        ))}
      </AnimatePresence>
    </motion.div>
  );
};
