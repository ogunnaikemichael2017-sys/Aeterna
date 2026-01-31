
import React from 'react';
import { BRAND_NAME } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#f9f9f9] pt-24 pb-12 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-gray-200 pb-20">
        
        {/* Brand Info */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold tracking-[0.2em] serif">{BRAND_NAME}</h3>
          <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
            Designing effortless luxury for the modern world. We believe in high-quality materials and genderless silhouettes.
          </p>
        </div>

        {/* Links Column 1 */}
        <div className="space-y-6">
          <h4 className="text-[10px] uppercase tracking-widest font-bold">Collections</h4>
          <ul className="space-y-4 text-xs text-gray-600">
            <li><a href="#" className="hover:text-black transition-colors">New Arrivals</a></li>
            <li><a href="#" className="hover:text-black transition-colors">Best Sellers</a></li>
            <li><a href="#" className="hover:text-black transition-colors">The Lookbook</a></li>
            <li><a href="#" className="hover:text-black transition-colors">Archive</a></li>
          </ul>
        </div>

        {/* Links Column 2 */}
        <div className="space-y-6">
          <h4 className="text-[10px] uppercase tracking-widest font-bold">Support</h4>
          <ul className="space-y-4 text-xs text-gray-600">
            <li><a href="#" className="hover:text-black transition-colors">Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-black transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-black transition-colors">Sustainability</a></li>
            <li><a href="#" className="hover:text-black transition-colors">FAQ</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="space-y-6">
          <h4 className="text-[10px] uppercase tracking-widest font-bold">Join the Inner Circle</h4>
          <p className="text-xs text-gray-500 leading-relaxed">
            Receive exclusive early access to drops and editorial content.
          </p>
          <div className="relative group">
            <input 
              type="email" 
              placeholder="Email Address"
              className="w-full bg-transparent border-b border-gray-300 py-3 pr-10 text-xs focus:outline-none focus:border-black transition-colors placeholder:text-gray-400"
            />
            <button className="absolute right-0 top-1/2 -translate-y-1/2 text-[10px] uppercase tracking-widest font-bold opacity-0 group-focus-within:opacity-100 transition-opacity">
              Join
            </button>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-[1400px] mx-auto mt-12 flex flex-col md:flex-row items-center justify-between text-[10px] uppercase tracking-widest text-gray-400 space-y-4 md:space-y-0">
        <p>&copy; {new Date().getFullYear()} {BRAND_NAME}. All Rights Reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-black">Instagram</a>
          <a href="#" className="hover:text-black">Twitter</a>
          <a href="#" className="hover:text-black">Pinterest</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
