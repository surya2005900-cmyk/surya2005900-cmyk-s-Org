import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { motion, AnimatePresence } from 'motion/react';
import { X, Star, CreditCard, ShoppingBag, Send, ShieldAlert, Award } from 'lucide-react';

export const ProductDetailModal: React.FC = () => {
  const { selectedProductForModal, setSelectedProductForModal, addToCart } = useShop();

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState<{ name: string; hex: string } | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState('');
  const [isAddedSuccessfully, setIsAddedSuccessfully] = useState(false);

  // Sync state whenever selected product changes
  useEffect(() => {
    if (selectedProductForModal) {
      setSelectedSize(selectedProductForModal.sizes[0]);
      setSelectedColor(selectedProductForModal.colors[0]);
      setQuantity(1);
      setActiveImage(selectedProductForModal.image);
      setIsAddedSuccessfully(false);
    }
  }, [selectedProductForModal]);

  if (!selectedProductForModal) return null;

  const product = selectedProductForModal;

  const handleAddToCart = () => {
    if (!selectedColor) return;
    addToCart(product, quantity, selectedSize, selectedColor);
    setIsAddedSuccessfully(true);
    setTimeout(() => {
      setIsAddedSuccessfully(false);
      setSelectedProductForModal(null);
    }, 1200);
  };

  const handleDirectWhatsAppBuyNow = () => {
    if (!selectedColor) return;
    const message = `*✨ IMMEDIATE LUXURY REQUEST - INDIAN COUTURE STORE ✨*\n\n` +
      `Hello Atelier Concierge! I want to request custom delivery/availability details for:\n` +
      `• Product: *${product.name}*\n` +
      `• Size requested: *${selectedSize}*\n` +
      `• Velvet Shade: *${selectedColor.name}*\n` +
      `• Requested Quantity: *${quantity}*\n` +
      `• Catalog price: *₹${(product.price * quantity).toLocaleString()}* (INR)\n\n` +
      `Please let me know if an artisan can confirm this appointment. Thank you!`;

    const encodedText = encodeURIComponent(message);
    const whatsappNum = "+15550204747";
    window.open(`https://wa.me/${whatsappNum}?text=${encodedText}`, '_blank');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedProductForModal(null)}
          className="fixed inset-0 bg-slate-950 cursor-pointer"
        />

        {/* Modal Main Board */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="relative bg-white dark:bg-slate-900 w-full max-w-4xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 z-10 rounded-none border border-slate-100 dark:border-slate-800"
        >
          {/* Close button */}
          <button
            onClick={() => setSelectedProductForModal(null)}
            className="absolute top-4 right-4 z-25 p-2 bg-white/70 hover:bg-white dark:bg-slate-950/70 dark:hover:bg-slate-950 hover:text-luxury-gold text-slate-900 dark:text-white transition-all rounded-full"
            aria-label="Close dialog"
          >
            <X size={18} />
          </button>

          {/* Left: Interactive Media Box */}
          <div className="p-6 sm:p-8 flex flex-col justify-center bg-slate-50 dark:bg-slate-950/40">
            <div className="relative aspect-[3/4] w-full overflow-hidden border border-slate-200 dark:border-slate-850">
              <img
                src={activeImage}
                alt={product.name}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80";
                }}
                className="w-full h-full object-cover object-top select-none"
              />
            </div>
            
            {/* Gallery Thumbnails */}
            {product.secondaryImage && (
              <div className="flex gap-2.5 mt-4">
                <button
                  onClick={() => setActiveImage(product.image)}
                  className={`w-14 h-16 border overflow-hidden transition-all ${
                    activeImage === product.image ? 'border-luxury-gold ring-1 ring-luxury-gold' : 'border-slate-200'
                  }`}
                >
                  <img
                    src={product.image}
                    alt="Primary view"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src = "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80";
                    }}
                  />
                </button>
                <button
                  onClick={() => setActiveImage(product.secondaryImage!)}
                  className={`w-14 h-16 border overflow-hidden transition-all ${
                    activeImage === product.secondaryImage ? 'border-luxury-gold ring-1 ring-luxury-gold' : 'border-slate-200'
                  }`}
                >
                  <img
                    src={product.secondaryImage}
                    alt="Secondary view"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src = "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80";
                    }}
                  />
                </button>
              </div>
            )}
          </div>

          {/* Right: Detailed Parameters Body */}
          <div className="p-6 sm:p-8 flex flex-col justify-between text-left h-full">
            <div className="space-y-5">
              
              {/* Category & Status Badges */}
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-slate-400">
                  {product.category}'s atelier
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[9px] font-bold text-luxury-gold uppercase">
                  <Award size={12} className="text-luxury-gold" /> Heritage series
                </span>
              </div>

              {/* Title & Price */}
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-tight">
                  {product.name}
                </h3>
                <div className="flex items-center gap-4 mt-2">
                  <span className="font-mono text-lg font-bold text-slate-900 dark:text-white">
                    ₹{product.price.toLocaleString()}
                  </span>
                  
                  {/* Rating display */}
                  <div className="flex items-center gap-1.5 pl-4 border-l border-slate-200 dark:border-slate-800">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={12}
                          className={
                            i < Math.floor(product.rating)
                              ? 'text-luxury-gold fill-luxury-gold'
                              : 'text-slate-300'
                          }
                        />
                      ))}
                    </div>
                    <span className="font-mono text-xs text-slate-500">
                      {product.rating.toFixed(1)} / {product.reviewsCount} reviews
                    </span>
                  </div>
                </div>
              </div>

              {/* Descriptive text */}
              <p className="font-sans text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {product.description}
              </p>

              {/* Active Color Sizing Selector */}
              {selectedColor && (
                <div className="space-y-2">
                  <label className="font-sans text-[10px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-350">
                    Sartorial Shade: <span className="text-slate-500 font-normal">{selectedColor.name}</span>
                  </label>
                  <div className="flex items-center gap-2.5">
                    {product.colors.map((color) => (
                      <button
                        key={color.hex}
                        onClick={() => setSelectedColor(color)}
                        className={`w-7 h-7 rounded-full border flex items-center justify-center transition-all ${
                          selectedColor.hex === color.hex ? 'border-luxury-gold ring-1 ring-luxury-gold' : 'border-transparent'
                        }`}
                        title={color.name}
                      >
                        <span
                          className="w-5 h-5 rounded-full border border-slate-300"
                          style={{ backgroundColor: color.hex }}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size selectors */}
              <div className="space-y-2">
                <div className="flex justify-between items-baseline">
                  <label className="font-sans text-[10px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-350">
                    Select Size
                  </label>
                  <span className="text-[9px] text-slate-400 font-mono tracking-wider underline cursor-help">
                    Atelier Sizing Guide
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`font-mono text-xs font-semibold px-3 py-1.5 border transition-all ${
                        selectedSize === size
                          ? 'border-luxury-gold bg-luxury-gold-cream dark:bg-slate-800 text-luxury-gold'
                          : 'border-slate-200 dark:border-slate-800 hover:border-slate-400 text-slate-700 dark:text-slate-350 bg-white dark:bg-slate-900/50'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Increments */}
              <div className="space-y-2">
                <label className="font-sans text-[10px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-350">
                  Select Quantity
                </label>
                <div className="flex items-center border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 w-28">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="flex-1 py-1.5 text-center hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-luxury-gold text-slate-500 transition-all font-mono text-sm"
                  >
                    -
                  </button>
                  <span className="flex-1 text-center font-mono text-xs font-semibold text-slate-900 dark:text-white">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="flex-1 py-1.5 text-center hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-luxury-gold text-slate-500 transition-all font-mono text-sm"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Actions segment (Add to Cart / WhatsApp Checkout) */}
            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 space-y-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleAddToCart}
                  disabled={isAddedSuccessfully}
                  className={`flex-1 font-sans text-xs font-bold uppercase tracking-widest py-3 text-center transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                    isAddedSuccessfully
                      ? 'bg-emerald-600 border border-emerald-600 text-white'
                      : 'bg-slate-950 dark:bg-white text-white dark:text-slate-950 hover:bg-transparent dark:hover:bg-transparent hover:text-slate-950 dark:hover:text-white border border-slate-950 dark:border-white'
                  }`}
                >
                  <ShoppingBag size={13} />
                  {isAddedSuccessfully ? 'Added to Atelier Box!' : 'Add to Box'}
                </button>
                <button
                  onClick={handleDirectWhatsAppBuyNow}
                  className="flex-1 font-sans text-xs font-bold uppercase tracking-widest bg-emerald-600 hover:bg-emerald-500 text-white py-3 text-center border border-emerald-600 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <Send size={11} />
                  Express WhatsApp Buy
                </button>
              </div>

              {/* Guarantees bar */}
              <div className="flex justify-between items-center text-[9px] font-sans text-slate-400">
                <span className="flex items-center gap-1">
                  <CreditCard size={11} className="text-luxury-gold" /> Insured Secure Checkout
                </span>
                <span className="flex items-center gap-1">
                  <ShieldAlert size={11} className="text-luxury-gold" /> Handcrafted Alterations
                </span>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
