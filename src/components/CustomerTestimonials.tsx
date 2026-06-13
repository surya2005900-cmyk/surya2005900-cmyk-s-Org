import React, { useState } from 'react';
import { testimonials } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

export const CustomerTestimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-24 bg-transparent transition-colors duration-350 overflow-hidden relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Heading */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <p className="font-mono text-[9px] font-bold tracking-[0.4em] text-luxury-gold uppercase mb-3">Client Journeys</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            Voices of Elegance
          </h2>
          <div className="w-12 h-[1px] bg-luxury-gold mx-auto mb-4" />
          <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Read stories of how our custom fittings transformed premier events into memorable highlights.
          </p>
        </div>

        {/* Carousel Framework */}
        <div className="relative max-w-4xl mx-auto">
          {/* Quote mark decorator */}
          <div className="absolute top-0 left-0 -translate-x-6 -translate-y-8 opacity-[0.06] text-luxury-gold pointer-events-none hidden md:block">
            <Quote size={120} className="fill-luxury-gold" />
          </div>

          <div className="relative z-10 bg-white/80 dark:bg-slate-900/40 backdrop-blur-md border border-slate-200/50 dark:border-white/10 p-8 sm:p-12 md:p-16 shadow-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 25 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -25 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center"
              >
                {/* Client Portrait */}
                <div className="flex flex-col items-center text-center col-span-1">
                  <div className="relative w-28 h-28">
                    {/* Ring background */}
                    <div className="absolute inset-0 border border-luxury-gold rounded-full scale-105" />
                    <img
                      src={testimonials[activeIndex].image}
                      alt={testimonials[activeIndex].name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                  <h4 className="font-serif text-sm font-bold text-slate-900 dark:text-white mt-4">{testimonials[activeIndex].name}</h4>
                  <p className="font-sans text-[10px] uppercase tracking-wider text-slate-400 mt-0.5">{testimonials[activeIndex].role}</p>
                </div>

                {/* Testimonial body details */}
                <div className="col-span-1 md:col-span-2 space-y-4 text-left">
                  {/* Rating Stars */}
                  <div className="flex items-center gap-0.5">
                    {[...Array(testimonials[activeIndex].rating)].map((_, idx) => (
                      <Star key={idx} size={13} className="text-luxury-gold fill-luxury-gold" />
                    ))}
                  </div>
                  
                  <p className="font-sans text-xs sm:text-sm italic text-slate-600 dark:text-slate-350 leading-relaxed font-light">
                    "{testimonials[activeIndex].comment}"
                  </p>
                  
                  <div className="h-[1.5px] w-8 bg-luxury-gold" />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Interactive Navigation button arrays */}
          <div className="flex items-center justify-between mt-8 max-w-xs mx-auto">
            <button
              id="testimonial-prev-btn"
              onClick={handlePrev}
              className="p-3 bg-white/50 dark:bg-slate-900/60 backdrop-blur-sm border border-slate-200 dark:border-white/10 hover:border-luxury-gold hover:text-luxury-gold text-slate-700 dark:text-white transition-all rounded-full flex items-center justify-center cursor-pointer"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft size={16} />
            </button>
            
            {/* Slide Bullets */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 transition-all duration-300 rounded-full cursor-pointer ${
                    activeIndex === idx ? 'w-6 bg-luxury-gold animate-pulse' : 'w-1.5 bg-slate-300 dark:bg-slate-700'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              id="testimonial-next-btn"
              onClick={handleNext}
              className="p-3 bg-white/50 dark:bg-slate-900/60 backdrop-blur-sm border border-slate-200 dark:border-white/10 hover:border-luxury-gold hover:text-luxury-gold text-slate-700 dark:text-white transition-all rounded-full flex items-center justify-center cursor-pointer"
              aria-label="Next Testimonial"
            >
              <ChevronLeft size={16} className="rotate-180" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
