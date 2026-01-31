
import React, { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Section from './components/Section';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import { PRODUCTS } from './constants';
import { Product, CartItem } from './types';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = useCallback((product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  }, []);

  const updateQuantity = useCallback((id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  }, []);

  const newArrivals = PRODUCTS.filter(p => p.isNewArrival);
  const clothing = PRODUCTS.filter(p => p.category === 'Clothing');
  const footwear = PRODUCTS.filter(p => p.category === 'Footwear');
  const headwear = PRODUCTS.filter(p => p.category === 'Headwear');

  return (
    <div className="min-h-screen">
      <Navbar 
        onBagClick={() => setIsCartOpen(true)} 
        cartCount={cart.reduce((s, i) => s + i.quantity, 0)} 
      />
      
      <main>
        <Hero />
        
        <Section 
          id="new-arrivals" 
          title="The Latest Release" 
          subtitle="Newly Curated"
          products={newArrivals}
          onAddToCart={addToCart}
        />

        <div className="bg-gray-50 py-32 px-6 flex flex-col items-center justify-center text-center space-y-8">
          <h2 className="text-3xl md:text-5xl serif max-w-2xl leading-tight">
            Designed for those who appreciate the silence between the details.
          </h2>
          <a href="#clothing" className="text-xs uppercase tracking-widest font-bold underline underline-offset-8">
            Read Our Manifesto
          </a>
        </div>

        <Section 
          id="clothing" 
          title="Unisex Wears" 
          subtitle="Essential Silhouettes"
          products={clothing}
          onAddToCart={addToCart}
        />

        <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="relative aspect-square md:aspect-auto overflow-hidden bg-gray-200">
                <img src="https://picsum.photos/id/111/1200/1200" alt="Lookbook 1" className="w-full h-full object-cover grayscale" />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <button className="px-8 py-4 bg-white text-black text-[10px] uppercase tracking-widest font-bold">View Lookbook</button>
                </div>
            </div>
            <div className="relative aspect-square md:aspect-auto overflow-hidden bg-gray-200 border-l border-white">
                <img src="https://picsum.photos/id/112/1200/1200" alt="Lookbook 2" className="w-full h-full object-cover grayscale" />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <button className="px-8 py-4 bg-white text-black text-[10px] uppercase tracking-widest font-bold">Shop Footwear</button>
                </div>
            </div>
        </div>

        <Section 
          id="footwear" 
          title="Minimalist Shoes" 
          subtitle="Everyday Foundation"
          products={footwear}
          onAddToCart={addToCart}
        />

        <Section 
          id="headwear" 
          title="Premium Caps" 
          subtitle="Final Touch"
          products={headwear}
          onAddToCart={addToCart}
        />
      </main>

      <Footer />

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        onRemove={removeFromCart}
        onUpdateQuantity={updateQuantity}
      />
    </div>
  );
};

export default App;
