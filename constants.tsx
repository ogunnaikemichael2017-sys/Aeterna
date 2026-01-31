
import React from 'react';
import { Product } from './types';

export const BRAND_NAME = "AETERNA";

export const PRODUCTS: Product[] = [
  // Clothing
  {
    id: 'c1',
    name: 'Oversized Raw Edge Hoodie',
    price: 185.00,
    category: 'Clothing',
    subCategory: 'Unisex Wears',
    description: 'Heavyweight organic cotton with a relaxed silhouette.',
    primaryImage: 'https://picsum.photos/id/101/800/1000',
    secondaryImage: 'https://picsum.photos/id/102/800/1000',
    isNewArrival: true
  },
  {
    id: 'c2',
    name: 'Essential Boxy Tee',
    price: 65.00,
    category: 'Clothing',
    subCategory: 'Unisex Wears',
    description: 'Minimalist fit with drop shoulders and premium knit.',
    primaryImage: 'https://picsum.photos/id/103/800/1000',
    secondaryImage: 'https://picsum.photos/id/104/800/1000'
  },
  {
    id: 'c3',
    name: 'Graphite Lounge Set',
    price: 240.00,
    category: 'Clothing',
    subCategory: 'Unisex Wears',
    description: 'Two-piece tonal set for effortless city wear.',
    primaryImage: 'https://picsum.photos/id/106/800/1000',
    secondaryImage: 'https://picsum.photos/id/107/800/1000',
    isNewArrival: true
  },
  // Footwear
  {
    id: 'f1',
    name: 'Ghost Runner Sneakers',
    price: 320.00,
    category: 'Footwear',
    subCategory: 'Minimalist Shoes',
    description: 'Monochrome leather sneakers with tech soles.',
    primaryImage: 'https://picsum.photos/id/21/800/1000',
    secondaryImage: 'https://picsum.photos/id/22/800/1000',
    isNewArrival: true
  },
  {
    id: 'f2',
    name: 'Canvas Low Top',
    price: 145.00,
    category: 'Footwear',
    subCategory: 'Minimalist Shoes',
    description: 'Durable canvas in ivory white.',
    primaryImage: 'https://picsum.photos/id/23/800/1000',
    secondaryImage: 'https://picsum.photos/id/24/800/1000'
  },
  // Headwear
  {
    id: 'h1',
    name: 'Structured Canvas Cap',
    price: 55.00,
    category: 'Headwear',
    subCategory: 'Premium Caps',
    description: 'Classic 6-panel construction with metal hardware.',
    primaryImage: 'https://picsum.photos/id/250/800/1000',
    secondaryImage: 'https://picsum.photos/id/251/800/1000'
  },
  {
    id: 'h2',
    name: 'Tonal Wool Beanie',
    price: 45.00,
    category: 'Headwear',
    subCategory: 'Premium Caps',
    description: 'Fine-knit merino wool for cooler climates.',
    primaryImage: 'https://picsum.photos/id/252/800/1000',
    secondaryImage: 'https://picsum.photos/id/253/800/1000',
    isNewArrival: true
  }
];

export const Icons = {
  Search: () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
    </svg>
  ),
  Bag: () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
    </svg>
  ),
  Close: () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
  ),
  ArrowRight: () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
    </svg>
  )
};
