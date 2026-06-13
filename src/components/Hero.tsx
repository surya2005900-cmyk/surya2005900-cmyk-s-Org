import React from 'react';
import { useShop } from '../context/ShopContext';
import { motion } from 'motion/react';
import { ArrowDown, Sparkles } from 'lucide-react';

export const Hero: React.FC = () => {
  const { triggerScrollToSection, setSelectedCategory } = useShop();

  const handleShopNow = () => {
    setSelectedCategory('all');
    triggerScrollToSection('trending');
  };

  const handleExplore = () => {
    triggerScrollToSection('collections');
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950"
    >
      {/* Editorial Image Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/luxury_fashion_hero_1781360794169.jpg"
          alt="Luxury Fashion Campaign"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-70 scale-105 select-none"
        />
        {/* Navy/Gold Premium Vignette and Gradient Modifiers */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/40" />
      </div>

      {/* Hero Content Column */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-left w-full">
        <div className="max-w-xl sm:max-w-2xl">
          {/* Sparkles / Brand tag */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-35 py-1.5 bg-luxury-gold/10 border border-luxury-gold/35 rounded-none mb-6 backdrop-blur-md"
          >
            <Sparkles size={11} className="text-luxury-gold animate-pulse" />
            <span className="font-mono text-[9px] font-bold tracking-[0.3em] uppercase text-luxury-gold-light">
              Limited Atelier Release
            </span>
          </motion.div>

          {/* Animated Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-4xl sm:text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6"
          >
            Discover Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-luxury-gold via-yellow-200 to-luxury-gold-light italic font-medium">
              Royal Heritage
            </span>
          </motion.h1>

          {/* Luxury descriptive subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-sans text-xs sm:text-sm text-slate-300 tracking-wide leading-relaxed mb-10 max-w-md"
          >
            Experience pure sartorial excellence. We weave heritage craftsmanship and royal Indian aesthetics into gorgeous hand-woven sarees, wedding lehengas, and royal bandhgalas, conceptualized for majestic grace.
          </motion.p>

          {/* Elegant CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <button
              id="hero-shop-now-btn"
              onClick={handleShopNow}
              className="px-8 py-3.5 bg-luxury-gold hover:bg-luxury-gold-dark text-slate-950 font-sans text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 shadow-xl cursor-pointer hover:shadow-luxury-gold/25"
            >
              Shop Couture
            </button>
            <button
              id="hero-explore-btn"
              onClick={handleExplore}
              className="px-8 py-3.5 border border-white/60 hover:border-luxury-gold text-white hover:text-luxury-gold bg-white/5 hover:bg-white/10 backdrop-blur-sm font-sans text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer"
            >
              Explore Collections
            </button>
          </motion.div>
        </div>
      </div>

      {/* Animated Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ duration: 1, delay: 1 }}
          className="font-mono text-[8px] tracking-[0.4em] uppercase text-white"
        >
          SCROLL TO PREVIEW
        </motion.span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="p-2 cursor-pointer rounded-full border border-white/20 hover:border-luxury-gold/50 text-white/50 hover:text-luxury-gold transition-colors"
          onClick={() => triggerScrollToSection('collections')}
        >
          <ArrowDown size={14} />
        </motion.div>
      </div>
    </section>
  );
};
