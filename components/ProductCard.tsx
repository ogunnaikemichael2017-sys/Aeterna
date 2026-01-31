
import React, { useState } from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="group relative flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-[#f7f7f7]">
        {product.isNewArrival && (
          <span className="absolute top-4 left-4 z-10 bg-white px-2 py-1 text-[8px] uppercase tracking-widest font-bold shadow-sm">
            New
          </span>
        )}
        
        <img 
          src={product.primaryImage} 
          alt={product.name}
          className={`w-full h-full object-cover transition-all duration-700 ease-in-out ${
            isHovered ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
          }`}
        />
        
        <img 
          src={product.secondaryImage} 
          alt={`${product.name} detail`}
          className={`absolute inset-0 w-full h-h-full object-cover transition-all duration-700 ease-in-out ${
            isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        />

        {/* Quick Add Button */}
        <button 
          onClick={() => onAddToCart(product)}
          className={`absolute bottom-0 left-0 w-full py-4 bg-black text-white text-[10px] uppercase tracking-widest font-bold transition-transform duration-300 ${
            isHovered ? 'translate-y-0' : 'translate-y-full'
          }`}
        >
          Quick Add
        </button>
      </div>

      {/* Info */}
      <div className="pt-4 pb-8 text-center flex flex-col items-center">
        <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">{product.subCategory}</p>
        <h3 className="text-sm font-medium mb-1 tracking-tight group-hover:underline underline-offset-4">{product.name}</h3>
        <p className="text-sm text-gray-600">${product.price.toFixed(2)}</p>
      </div>
    </div>
  );
};

export default ProductCard;
