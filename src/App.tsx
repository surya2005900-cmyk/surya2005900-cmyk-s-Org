import React, { useState, useEffect } from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedCollections } from './components/FeaturedCollections';
import { TrendingProducts } from './components/TrendingProducts';
import { WhyChooseUs } from './components/WhyChooseUs';
import { CustomerTestimonials } from './components/CustomerTestimonials';
import { FashionGallery } from './components/FashionGallery';
import { AboutUs } from './components/AboutUs';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { AtelierAdminPanel } from './components/AtelierAdminPanel';
import { ArrowUp, MessageSquare, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const AppContent: React.FC = () => {
  const { isDarkMode, triggerScrollToSection } = useShop();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showWhatsAppHint, setShowWhatsAppHint] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Scroll detectors
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Micro-interaction trigger for WhatsApp helper hint
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWhatsAppHint(true);
    }, 4500);
    return () => clearTimeout(timer);
  }, []);

  // Preloading animation
  useEffect(() => {
    const loaderTimer = setTimeout(() => {
      setIsLoading(false);
    }, 1800);
    return () => clearTimeout(loaderTimer);
  }, []);

  const handleWhatsAppFloatClick = () => {
    const message = `*✨ HELLO CONCIERGE - SHAHI ATELIER ✨*\n\n` +
      `Hello! I am browsing your premium website. I would love to consult an artisan regarding customized catalog fabrics, traditional color charts, or bespoke fitting sessions in Jaipur / Mumbai.`;
    const encodedText = encodeURIComponent(message);
    const whatsappNum = "+15550204747";
    window.open(`https://wa.me/${whatsappNum}?text=${encodedText}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0F172A] text-slate-800 dark:text-slate-100 selection:bg-luxury-gold selection:text-slate-950 transition-colors duration-300 relative overflow-hidden">
      
      {/* Immersive UI Atmospheric Glowing Circles */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-30 dark:opacity-40 transition-opacity duration-500">
        <div className="absolute top-[-10%] left-[-15%] w-[60vw] h-[60vw] rounded-full bg-[#D4AF37] blur-[150px] mix-blend-screen" />
        <div className="absolute top-[35%] right-[-15%] w-[50vw] h-[50vw] rounded-full bg-[#1E293B] dark:bg-sky-950/45 blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-[-10%] left-[10%] w-[65vw] h-[65vw] rounded-full bg-[#D4AF37]/35 blur-[165px] mix-blend-screen" />
      </div>

      {/* Luxury Brand Entrance Preloader */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="fixed inset-0 z-50 bg-slate-950 flex flex-col items-center justify-center p-6 text-center select-none"
          >
            {/* Elegant fading borders */}
            <div className="relative p-12 max-w-sm">
              <div className="absolute inset-0 border border-luxury-gold/25 animate-pulse" />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1.5 bg-slate-950 px-4">
                <Sparkles size={16} className="text-luxury-gold animate-bounce" />
              </div>
              
              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="font-serif text-3xl sm:text-4xl tracking-wider text-white font-extrabold"
              >
                SHAHI <span className="text-luxury-gold italic">ATELIER</span>
              </motion.h1>
              <p className="text-[10px] uppercase tracking-[0.45em] font-mono text-slate-500 mt-2">Royal Indian Couture</p>

              {/* Gold spinning loader bar */}
              <div className="w-16 h-[1.5px] bg-slate-800 mx-auto mt-6 relative overflow-hidden">
                <div className="absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-transparent via-luxury-gold to-transparent animate-[shimmer_1s_infinite]" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!isLoading && (
        <>
          {/* Main Structural Framework */}
          <Navbar />
          
          <main>
            <Hero />
            <FeaturedCollections />
            <TrendingProducts />
            <WhyChooseUs />
            <CustomerTestimonials />
            <FashionGallery />
            <AboutUs />
            <ContactSection />
          </main>
          
          <Footer />

          {/* Floating Action Bars */}
          <div className="fixed bottom-6 right-6 z-35 flex flex-col gap-3 items-end">
            
            {/* WhatsApp floating widget */}
            <div className="flex items-center gap-2.5">
              {/* Expandable chat assistant helper */}
              <AnimatePresence>
                {showWhatsAppHint && (
                  <motion.div
                    initial={{ opacity: 0, x: 20, scale: 0.9 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 20, scale: 0.9 }}
                    className="bg-white dark:bg-slate-900 shadow-xl border border-slate-100 dark:border-slate-800 px-4 py-2.5 rounded-none text-left flex items-center gap-2 max-w-[210px] sm:max-w-xs pointer-events-none"
                  >
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse flex-shrink-0" />
                    <div>
                      <p className="font-serif text-[10px] font-bold text-slate-900 dark:text-white leading-none">Concierge Active</p>
                      <p className="font-sans text-[9px] text-slate-500 mt-0.5 leading-tight">Chat with our bespoke designer directly!</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                id="whatsapp-float-btn"
                onClick={handleWhatsAppFloatClick}
                className="w-12 h-12 rounded-full bg-emerald-600 shadow-xl border border-emerald-500 flex items-center justify-center hover:bg-emerald-500 text-white hover:scale-105 transition-all cursor-pointer relative"
                aria-label="Direct Consultation via WhatsApp"
              >
                <MessageSquare size={18} />
                <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border border-white dark:border-slate-950 animate-ping" />
              </button>
            </div>

            {/* Back to top widget */}
            <AnimatePresence>
              {showBackToTop && (
                <motion.button
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  onClick={() => triggerScrollToSection('navbar')}
                  className="w-12 h-12 rounded-full bg-white dark:bg-slate-900 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-800 hover:border-luxury-gold hover:text-luxury-gold shadow-lg flex items-center justify-center hover:scale-105 transition-all cursor-pointer"
                  aria-label="Scroll Back to Top"
                >
                  <ArrowUp size={16} />
                </motion.button>
              )}
            </AnimatePresence>

          </div>

          {/* Drawers and Overlays */}
          <CartDrawer />
          <ProductDetailModal />
          <AtelierAdminPanel />
        </>
      )}
    </div>
  );
};

export default function App() {
  return (
    <ShopProvider>
      <AppContent />
    </ShopProvider>
  );
}
