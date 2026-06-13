import React from 'react';
import { useShop } from '../context/ShopContext';
import { collections } from '../data';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export const FeaturedCollections: React.FC = () => {
  const { setSelectedCategory, triggerScrollToSection } = useShop();

  const handleCollectionSelect = (slug: 'men' | 'women' | 'kids') => {
    setSelectedCategory(slug);
    triggerScrollToSection('trending');
  };

  return (
    <section id="collections" className="py-24 bg-transparent transition-colors duration-350 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <p className="font-mono text-[9px] font-bold tracking-[0.4em] text-luxury-gold uppercase mb-3">Atelier Collections</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            Shop the Season's Best
          </h2>
          <div className="w-12 h-[1px] bg-luxury-gold mx-auto mb-4" />
          <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Meticulously structured categories featuring exclusive limited designs, soft raw silks, and heritage linings.
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {collections.map((col, index) => (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              onClick={() => handleCollectionSelect(col.slug)}
              className="relative h-[480px] group overflow-hidden bg-slate-900/40 backdrop-blur-md cursor-pointer shadow-xl rounded-none border border-slate-200/10 dark:border-white/10"
            >
              {/* Category Image */}
              <img
                src={col.image}
                alt={col.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out opacity-85 group-hover:opacity-70"
              />
              
              {/* Card Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent transition-opacity duration-300 group-hover:from-slate-950/95" />

              {/* Tag for inventory count */}
              <div className="absolute top-6 right-6 font-mono text-[9px] bg-white/10 group-hover:bg-luxury-gold text-white group-hover:text-slate-950 border border-white/20 group-hover:border-luxury-gold px-2.5 py-1 tracking-widest uppercase transition-all duration-300">
                {col.count} Silhouettes
              </div>

              {/* Bottom Content Frame */}
              <div className="absolute bottom-0 left-0 w-full p-8 flex flex-col justify-end text-left">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-white group-hover:text-luxury-gold transition-colors duration-300 leading-tight mb-2">
                  {col.name}
                </h3>
                <p className="font-sans text-xs text-slate-300 group-hover:text-slate-200 transition-colors duration-300 leading-relaxed mb-6 max-w-sm line-clamp-2">
                  {col.description}
                </p>
                <div className="inline-flex items-center gap-1 text-white group-hover:text-luxury-gold font-sans text-[10px] font-bold uppercase tracking-widest transition-colors duration-300">
                  Select Couture <ArrowRight size={12} className="group-hover:translate-x-1.5 transition-transform duration-300" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
