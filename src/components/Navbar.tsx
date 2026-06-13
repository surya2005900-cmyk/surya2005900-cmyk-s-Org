import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { ShoppingBag, Search, Moon, Sun, Menu, X, ArrowUpRight, Sliders } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar: React.FC = () => {
  const {
    cart,
    setIsCartOpen,
    isDarkMode,
    toggleDarkMode,
    searchQuery,
    setSearchQuery,
    triggerScrollToSection,
    isAdminOpen,
    setIsAdminOpen
  } = useShop();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Collections', id: 'collections' },
    { name: 'Trending', id: 'trending' },
    { name: 'Why Us', id: 'why-choose-us' },
    { name: 'Testimonials', id: 'testimonials' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'About Us', id: 'about-us' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <>
      <header
        id="navbar"
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isScrolled
            ? 'glass py-4 shadow-sm'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo Section */}
            <div 
              className="flex-shrink-0 cursor-pointer"
              onClick={() => triggerScrollToSection('home')}
            >
              <h1 className="font-serif text-xl sm:text-2xl tracking-wider font-extrabold flex items-center gap-1.5 transition-colors duration-300 text-slate-900 dark:text-white">
                SHAHI <span className="text-luxury-gold italic">ATELIER</span>
              </h1>
              <p className="text-[9px] uppercase tracking-[0.3em] font-mono text-slate-500 dark:text-slate-400">Indian Royal Boutique</p>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => triggerScrollToSection(link.id)}
                  className="font-sans text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer hover:text-luxury-gold text-slate-700 dark:text-slate-300"
                >
                  {link.name}
                </button>
              ))}
            </nav>

            {/* Action Bar (Search, Theme, Cart, Mobile Menu) */}
            <div className="flex items-center space-x-2 sm:space-x-4">
              {/* Searh Component */}
              <div className="relative flex items-center">
                <AnimatePresence>
                  {isSearchExpanded && (
                    <motion.input
                      initial={{ width: 0, opacity: 0 }}
                      animate={{ width: 180, opacity: 1 }}
                      exit={{ width: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search couture..."
                      className="font-sans text-xs bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-full px-4 py-1.5 focus:outline-none border border-slate-200 dark:border-slate-700 placeholder-slate-400 mr-2"
                    />
                  )}
                </AnimatePresence>
                <button
                  id="search-toggle-btn"
                  onClick={() => setIsSearchExpanded(!isSearchExpanded)}
                  className="p-2 text-slate-700 dark:text-slate-300 hover:text-luxury-gold transition-colors"
                  aria-label="Search"
                >
                  <Search size={18} />
                </button>
              </div>

              {/* Admin Panel Trigger */}
              <button
                id="admin-trigger-btn"
                onClick={() => setIsAdminOpen(true)}
                className="p-2 text-slate-700 dark:text-slate-300 hover:text-luxury-gold transition-colors flex items-center gap-1.5"
                title="Atelier Admin Desk"
                aria-label="Admin Desk"
              >
                <Sliders size={18} className="text-luxury-gold" />
                <span className="hidden md:inline font-mono text-[9px] font-bold uppercase tracking-widest text-slate-450">Studio Desk</span>
              </button>

              {/* Theme Toggle */}
              <button
                id="theme-toggle-btn"
                onClick={toggleDarkMode}
                className="p-2 text-slate-700 dark:text-slate-300 hover:text-luxury-gold transition-colors"
                aria-label="Toggle Theme"
              >
                {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              {/* Shopping Cart Trigger */}
              <button
                id="cart-trigger-btn"
                onClick={() => setIsCartOpen(true)}
                className="p-2 text-slate-700 dark:text-slate-300 hover:text-luxury-gold transition-colors relative"
                aria-label="Shopping Cart"
              >
                <ShoppingBag size={18} />
                {totalItems > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-luxury-gold text-slate-950 font-mono text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white dark:border-slate-950 shadow-sm"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </button>

              {/* Mobile Menu Toggle */}
              <button
                id="mobile-menu-toggle-btn"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-slate-700 dark:text-slate-300 hover:text-luxury-gold lg:hidden transition-colors"
                aria-label="Toggle Mobile Menu"
              >
                {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Flyout */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[72px] left-0 w-full z-30 glass shadow-lg lg:hidden"
          >
            <div className="max-w-7xl mx-auto px-4 py-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      triggerScrollToSection(link.id);
                    }}
                    className="text-left py-2 px-3 hover:bg-slate-100 dark:hover:bg-slate-800 rounded font-sans text-xs uppercase tracking-wider text-slate-800 dark:text-slate-200 hover:text-luxury-gold block transition-all"
                  >
                    {link.name}
                  </button>
                ))}
              </div>
              
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center text-xs font-mono text-slate-500">
                <span>FASHION DRESS SHOP</span>
                <span className="text-luxury-gold inline-flex items-center gap-1">
                  Couture Collection <ArrowUpRight size={12} />
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
