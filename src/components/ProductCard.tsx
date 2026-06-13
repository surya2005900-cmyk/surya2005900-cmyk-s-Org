import React, { useState } from 'react';
import { Product } from '../types';
import { useShop } from '../context/ShopContext';
import { motion } from 'motion/react';
import { Star, Eye, ShoppingCart, MessageSquare, Sparkles } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, setSelectedProductForModal } = useShop();
  const [isHovered, setIsHovered] = useState(false);

  // Quick WhatsApp checkout for a single product directly
  const handleDirectWhatsApp = (e: React.MouseEvent) => {
    e.stopPropagation();
    const message = `*✨ LUXURY CONSULTATION request - INDIAN COUTURE STORE ✨*\n\n` +
      `Hello! I am absolutely enchanted by: *${product.name}*\n` +
      `• Category: _${product.category.toUpperCase()}_\n` +
      `• Concierge Price: *₹${product.price.toLocaleString()}* (INR)\n\n` +
      `Please let me know if sizes are currently available and what the estimated tailoring lead times are. Thank you!`;

    const encodedText = encodeURIComponent(message);
    const whatsappNum = "+15550204747";
    window.open(`https://wa.me/${whatsappNum}?text=${encodedText}`, '_blank');
  };

  const handleAddToCartDefault = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Use first size and first color as default for instant click
    addToCart(product, 1, product.sizes[0], product.colors[0]);
  };

  const handleCardClick = () => {
    setSelectedProductForModal(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
      className="group relative flex flex-col h-full cursor-pointer bg-white/80 dark:bg-slate-900/40 backdrop-blur-md border border-slate-200/50 dark:border-white/10 hover:border-luxury-gold/40 hover:scale-[1.01] transition-all duration-300 shadow-xl"
    >
      {/* Upper Media Block */}
      <div className="relative overflow-hidden bg-slate-105 h-[340px]">
        {/* Status Badges */}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="font-mono text-[8px] font-bold tracking-[0.15em] bg-luxury-blue bg-slate-950 text-white dark:bg-white dark:text-slate-950 px-2 py-0.5 uppercase border border-white/10 shadow-sm">
              New In
            </span>
          )}
          {product.isBestSeller && (
            <span className="font-mono text-[8px] font-bold tracking-[0.15em] bg-luxury-gold text-slate-950 px-2 py-0.5 uppercase shadow-sm">
              Best Seller
            </span>
          )}
        </div>

        {/* Dynamic Image toggling */}
        <img
          src={isHovered && product.secondaryImage ? product.secondaryImage : product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          onError={(e) => {
            // Drop-in beautiful premium Varanasi silk background fallback if photo reference breaks
            e.currentTarget.src = "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80";
          }}
          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 select-none"
        />

        {/* Glassmorphic Actions overlay on Hover */}
        <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/45 transition-colors duration-450 z-10" />
        
        {/* Animated bottom actions row */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center justify-center gap-2 w-full px-4 transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedProductForModal(product);
            }}
            id={`quick-view-${product.id}`}
            className="p-2.5 bg-white text-slate-900 hover:bg-luxury-gold hover:text-slate-950 transition-all text-xs border border-white"
            title="Quick View Details"
          >
            <Eye size={14} />
          </button>
          
          <button
            onClick={handleAddToCartDefault}
            id={`add-to-cart-${product.id}`}
            className="p-2.5 bg-slate-950 text-white hover:bg-luxury-gold hover:text-slate-950 transition-all text-xs border border-slate-950 flex items-center gap-1.5 font-sans font-bold uppercase tracking-wider text-[10px]"
          >
            <ShoppingCart size={13} /> Add
          </button>
          
          <button
            onClick={handleDirectWhatsApp}
            id={`whatsapp-${product.id}`}
            className="p-2.5 bg-emerald-600 text-white hover:bg-emerald-500 transition-all text-xs border border-emerald-600 font-sans font-bold uppercase tracking-wider text-[10px] flex items-center gap-1"
            title="Sartorial Consult via WhatsApp"
          >
            <MessageSquare size={13} /> Buy
          </button>
        </div>
      </div>

      {/* Product Information Body */}
      <div className="p-5 flex-1 flex flex-col justify-between text-left">
        <div>
          {/* Subline Category details */}
          <div className="flex justify-between items-center mb-1">
            <span className="font-mono text-[9px] uppercase tracking-widest text-slate-400 group-hover:text-luxury-gold transition-colors block">
              {product.category}'s wear
            </span>
            <div className="flex items-center gap-0.5">
              <Star size={10} className="fill-luxury-gold text-luxury-gold" />
              <span className="font-mono text-[10px] font-semibold text-slate-700 dark:text-slate-350">{product.rating.toFixed(1)}</span>
            </div>
          </div>

          <h3 className="font-serif text-sm font-bold text-slate-900 dark:text-white leading-snug line-clamp-1 group-hover:text-luxury-gold transition-colors duration-250">
            {product.name}
          </h3>
        </div>

        {/* Pricing Segment */}
        <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <span className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-300">
            ₹{product.price.toLocaleString()}
          </span>
          <span className="text-[10px] font-sans text-slate-400">
            {product.reviewsCount} reviews
          </span>
        </div>
      </div>
    </motion.div>
  );
};
