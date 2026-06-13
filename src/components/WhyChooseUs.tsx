import React from 'react';
import { whyChooseUs } from '../data';
import { Crown, Sparkles, ShieldCheck, Truck, Fingerprint } from 'lucide-react';
import { motion } from 'motion/react';

export const WhyChooseUs: React.FC = () => {
  // Simple map from string icon to React element
  const iconMap = (iconName: string) => {
    switch (iconName) {
      case 'Crown':
        return <Crown size={22} className="text-luxury-gold" />;
      case 'Sparkles':
        return <Sparkles size={22} className="text-luxury-gold" />;
      case 'ShieldCheck':
        return <ShieldCheck size={22} className="text-luxury-gold" />;
      case 'Truck':
        return <Truck size={22} className="text-luxury-gold" />;
      default:
        return <Crown size={22} className="text-luxury-gold" />;
    }
  };

  return (
    <section id="why-choose-us" className="py-24 bg-transparent transition-colors duration-350 border-t border-b border-slate-200/10 dark:border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <p className="font-mono text-[9px] font-bold tracking-[0.4em] text-luxury-gold uppercase mb-3">Brand Superiority</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            Why Choose Fashion Dress Store
          </h2>
          <div className="w-12 h-[1px] bg-luxury-gold mx-auto mb-4" />
          <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            For decades, our private atelier has championed precision, sustainability, and absolute client gratification.
          </p>
        </div>

        {/* Features Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseUs.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/85 dark:bg-slate-900/45 backdrop-blur-md p-8 border border-slate-200/40 dark:border-white/10 transition-all duration-300 hover:border-luxury-gold/50 hover:scale-[1.01] group flex flex-col justify-between shadow-lg"
            >
              <div>
                {/* Header icon badge */}
                <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 flex items-center justify-center border border-slate-100 dark:border-slate-750 group-hover:bg-luxury-gold/5 group-hover:border-luxury-gold transition-colors mb-6">
                  {iconMap(feature.icon)}
                </div>
                
                <h3 className="font-serif text-base font-bold text-slate-900 dark:text-white mb-2 group-hover:text-luxury-gold transition-colors">
                  {feature.title}
                </h3>
                
                <p className="font-sans text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Decorative signature mark */}
              <div className="mt-8 pt-4 border-t border-slate-50 dark:border-slate-850 flex justify-between items-center">
                <span className="font-mono text-[8px] uppercase tracking-widest text-slate-450">Verified Standard</span>
                <Fingerprint size={12} className="text-slate-300 dark:text-slate-705 group-hover:text-luxury-gold transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
