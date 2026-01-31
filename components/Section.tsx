
import React from 'react';
import { Product } from '../types';
import ProductCard from './ProductCard';

interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  products: Product[];
  onAddToCart: (p: Product) => void;
}

const Section: React.FC<SectionProps> = ({ id, title, subtitle, products, onAddToCart }) => {
  return (
    <section id={id} className="py-24 px-6 md:px-12 border-t border-gray-100">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-12 text-center md:text-left">
          {subtitle && (
            <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400 mb-2">{subtitle}</p>
          )}
          <h2 className="text-3xl md:text-4xl serif tracking-tight">{title}</h2>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {products.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={onAddToCart} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Section;
