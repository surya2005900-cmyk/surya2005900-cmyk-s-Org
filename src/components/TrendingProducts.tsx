import React from 'react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from './ProductCard';
import { Search, Sparkles, FilterX } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const TrendingProducts: React.FC = () => {
  const {
    products,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory
  } = useShop();

  const categoriesSet: { name: string; slug: typeof selectedCategory }[] = [
    { name: 'All Silhouettes', slug: 'all' },
    { name: "Women's Couture", slug: 'women' },
    { name: "Men's Sartorial", slug: 'men' },
    { name: 'Petite Luxe (Kids)', slug: 'kids' },
  ];

  // Filtering Pipeline
  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <section id="trending" className="py-24 bg-transparent transition-colors duration-350 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="text-left">
            <p className="font-mono text-[9px] font-bold tracking-[0.4em] text-luxury-gold uppercase mb-3">Atelier Collections</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
              Trending Silhouettes
            </h2>
            <div className="w-12 h-[1.5px] bg-luxury-gold mt-4 mb-4" />
            <p className="font-sans text-xs sm:text-sm text-slate-500 max-w-md">
              Unrivaled aesthetics forged from elite heavy silk, luxurious French devoré velvet, and double-plaited cashmere linings.
            </p>
          </div>

          {/* Inline Filter Search component */}
          <div className="relative w-full max-w-xs flex items-center">
            <input
              type="text"
              placeholder="Search trending collections..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full font-sans text-xs bg-white/50 dark:bg-slate-900/60 backdrop-blur-md text-slate-900 dark:text-white rounded-none border border-slate-200/50 dark:border-white/10 pl-10 pr-4 py-3 focus:outline-none focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold transition-colors block shadow-sm"
            />
            <Search size={14} className="absolute left-3.5 text-slate-400" />
          </div>
        </div>

        {/* Tab Filters row */}
        <div className="flex flex-wrap items-center gap-2 mb-10 border-b border-slate-100 dark:border-slate-800 pb-4">
          {categoriesSet.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`font-sans text-[10px] sm:text-xs font-bold uppercase tracking-widest px-4 sm:px-6 py-2.5 transition-all duration-300 relative cursor-pointer ${
                selectedCategory === cat.slug
                  ? 'text-luxury-gold'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              {cat.name}
              {selectedCategory === cat.slug && (
                <motion.div
                  layoutId="activeCategoryBorder"
                  className="absolute bottom-0 left-0 w-full h-[1.5px] bg-luxury-gold"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Dynamic Products Grid */}
        <AnimatePresence mode="popLayout">
          {filteredProducts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="py-16 text-center border border-dashed border-slate-200 dark:border-slate-800 rounded-none flex flex-col items-center justify-center space-y-3"
            >
              <FilterX size={32} className="text-slate-400 stroke-[1.5]" />
              <div>
                <h4 className="font-serif text-sm font-semibold text-slate-900 dark:text-white">No Haute-Couture Found</h4>
                <p className="text-xs text-slate-500 max-w-xs mx-auto mt-1">
                  Adjust your filters or query to explore our secondary bespoke catalog selections.
                </p>
              </div>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="font-sans text-[10px] font-bold uppercase tracking-widest text-luxury-gold hover:text-luxury-gold-dark underline"
              >
                Clear all search filters
              </button>
            </motion.div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom micro notice */}
        <div className="mt-12 flex justify-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-50 dark:bg-slate-850/50 border border-slate-100 dark:border-slate-800 rounded-none text-left">
            <Sparkles size={11} className="text-luxury-gold flex-shrink-0 animate-bounce" />
            <p className="font-sans text-[10px] text-slate-500">
              Not seeing details you require? We support bespoke sizing adaptations. Simply use the <b>Add to Cart</b> checkout to request tailored customizations!
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
