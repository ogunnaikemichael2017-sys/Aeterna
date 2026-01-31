
import React, { useState, useEffect } from 'react';
import { Icons, BRAND_NAME } from '../constants';

interface NavbarProps {
  onBagClick: () => void;
  cartCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ onBagClick, cartCount }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'New Arrivals', href: '#new-arrivals' },
    { name: 'Clothing', href: '#clothing' },
    { name: 'Footwear', href: '#footwear' },
    { name: 'Headwear', href: '#headwear' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 md:px-12 py-4 flex items-center justify-between ${
      isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100' : 'bg-transparent text-white'
    } ${!isScrolled && 'hover:bg-white/10'}`}>
      
      {/* Mobile Menu Button - Simplified */}
      <div className="md:hidden flex-1">
        <button className="p-1">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      </div>

      {/* Nav Links - Desktop */}
      <div className="hidden md:flex flex-1 items-center gap-8 text-[11px] uppercase tracking-widest font-medium">
        {navLinks.map((link) => (
          <a 
            key={link.name} 
            href={link.href} 
            className={`transition-opacity hover:opacity-50 ${isScrolled ? 'text-black' : 'text-white'}`}
          >
            {link.name}
          </a>
        ))}
      </div>

      {/* Logo */}
      <div className="flex-1 text-center">
        <a href="/" className={`text-2xl md:text-3xl font-bold tracking-[0.2em] serif transition-colors ${isScrolled ? 'text-black' : 'text-white'}`}>
          {BRAND_NAME}
        </a>
      </div>

      {/* Action Icons */}
      <div className="flex-1 flex justify-end items-center gap-6">
        <button className={`hover:opacity-50 transition-opacity ${isScrolled ? 'text-black' : 'text-white'}`}>
          <Icons.Search />
        </button>
        <button 
          onClick={onBagClick}
          className={`relative hover:opacity-50 transition-opacity ${isScrolled ? 'text-black' : 'text-white'}`}
        >
          <Icons.Bag />
          {cartCount > 0 && (
            <span className={`absolute -top-1 -right-1 flex items-center justify-center w-4 h-4 rounded-full text-[9px] font-bold ${isScrolled ? 'bg-black text-white' : 'bg-white text-black'}`}>
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
