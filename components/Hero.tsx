
import React, { useState, useEffect } from 'react';
import { generateEditorialImage } from '../geminiService';
import { Icons } from '../constants';

const Hero: React.FC = () => {
  const [heroImage, setHeroImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadHero() {
      const img = await generateEditorialImage("A stunning wide shot of a model in oversized streetwear against minimal brutalist architecture", "16:9");
      setHeroImage(img || 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1920');
      setLoading(false);
    }
    loadHero();
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image */}
      <div 
        className={`absolute inset-0 bg-gray-900 transition-opacity duration-1000 ${loading ? 'opacity-50' : 'opacity-100'}`}
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center text-white px-6">
        <p className="uppercase tracking-[0.3em] text-[10px] md:text-xs mb-4 animate-fade-in opacity-80">
          The New Standard of Unisex Luxury
        </p>
        <h1 className="text-5xl md:text-8xl lg:text-9xl mb-8 leading-tight serif italic animate-slide-up">
          Aesthetically <br /> Effortless
        </h1>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <a 
            href="#clothing"
            className="group flex items-center gap-3 px-8 py-4 bg-white text-black text-xs uppercase tracking-widest font-semibold hover:bg-black hover:text-white transition-all duration-300 min-w-[200px] justify-center"
          >
            Shop Collection
            <Icons.ArrowRight />
          </a>
          <a 
            href="#new-arrivals"
            className="px-8 py-4 border border-white text-white text-xs uppercase tracking-widest font-semibold hover:bg-white hover:text-black transition-all duration-300 min-w-[200px] justify-center"
          >
            Explore New
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
        <div className="w-[1px] h-16 bg-white" />
      </div>
    </section>
  );
};

export default Hero;
