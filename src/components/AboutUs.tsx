import React from 'react';
import { motion } from 'motion/react';
import { Compass, Sparkles, Feather, History, Award } from 'lucide-react';

export const AboutUs: React.FC = () => {
  return (
    <section id="about-us" className="py-24 bg-transparent transition-colors duration-350 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Brand Milestones & Statistics Frame */}
          <div className="lg:col-span-5 space-y-6">
            <span className="font-mono text-[9px] font-bold tracking-[0.4em] text-luxury-gold uppercase block">Atelier Heritage</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
              Crafting Elegance Since 1994
            </h2>
            <div className="w-12 h-[1px] bg-luxury-gold mt-2 mb-6" />
            
            <p className="font-sans text-xs text-slate-650 dark:text-slate-400 leading-relaxed font-light">
              Founded near the historic palaces of Rajasthan, "Shahi Atelier" began as an elite family concern catering to royal houses and connoisseurs who valued raw integrity in luxury hand-embroidered heritage clothing.
            </p>

            {/* Statistics Widgets */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-5 bg-white/80 dark:bg-slate-900/40 backdrop-blur-md border border-slate-200/50 dark:border-white/10 text-left shadow-lg">
                <span className="font-serif text-2xl sm:text-3xl font-extrabold text-luxury-gold font-mono block">30+</span>
                <span className="font-sans text-[10px] uppercase tracking-wider text-slate-500 font-semibold">Years of Tailoring</span>
              </div>
              <div className="p-5 bg-white/80 dark:bg-slate-900/40 backdrop-blur-md border border-slate-200/50 dark:border-white/10 text-left shadow-lg">
                <span className="font-serif text-2xl sm:text-3xl font-extrabold text-luxury-gold font-mono block">100%</span>
                <span className="font-sans text-[10px] uppercase tracking-wider text-slate-500 font-semibold">Banarasi Pure Silk</span>
              </div>
            </div>

            {/* Micro badge indicator */}
            <div className="flex items-center gap-3 p-3 bg-luxury-gold-cream/40 dark:bg-slate-900/40 backdrop-blur-sm border border-luxury-gold/15 text-left shadow-md">
              <Award size={18} className="text-luxury-gold flex-shrink-0" />
              <p className="font-sans text-[9px] text-slate-500">
                Highly commended in the Imperial Heritage Silk Concourse for structural brocade and zardozi innovation.
              </p>
            </div>
          </div>

          {/* Center Space decorator */}
          <div className="hidden lg:block lg:col-span-1" />

          {/* Right: Detailed mission and vision statements */}
          <div className="lg:col-span-6 space-y-10 text-left">
            {/* Story module block */}
            <div className="relative pl-6 border-l border-slate-200/55 dark:border-white/10 space-y-3">
              <div className="flex items-center gap-2">
                <Compass size={16} className="text-luxury-gold" />
                <h3 className="font-serif text-base font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">Our Brand Story</h3>
              </div>
              <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                We believe that clothing is not merely a covering, but high architectural art designed to empower, elevate, and outline individual beauty. Every seam, lining, and zipper choice inside our store goes through rigorous stress-testing to guarantee life-long heirloom performance.
              </p>
            </div>

            {/* Mission module block */}
            <div className="relative pl-6 border-l border-slate-200/55 dark:border-white/10 space-y-3">
              <div className="flex items-center gap-2">
                <Feather size={16} className="text-luxury-gold" />
                <h3 className="font-serif text-base font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">The Couture Mission</h3>
              </div>
              <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                To handcraft confidence. We empower individuals to showcase their utmost grace by bringing bespoke, private-salon tailoring attention to a global digital boutique context, eliminating intermediaries.
              </p>
            </div>

            {/* Vision module block */}
            <div className="relative pl-6 border-l border-slate-200/55 dark:border-white/10 space-y-3">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-luxury-gold" />
                <h3 className="font-serif text-base font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">Vision for the Future</h3>
              </div>
              <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                A sustainable future for luxury design. We aim to achieve completely zero-waste textile cutting workflows and rely entirely on water-smart organic silks and cashmere mills, respecting the ecosystem.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
