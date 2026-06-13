import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, Plus, Minus, Send, ShoppingBag, Gift } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart
  } = useShop();

  const [customerName, setCustomerName] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [customNotes, setCustomNotes] = useState('');
  const [isCheckoutFormOpen, setIsCheckoutFormOpen] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleWhatsAppCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    // Build the structural checkout text
    let message = `*✨ LUXURY ORDER - INDIAN COUTURE STORE ✨*\n\n`;
    message += `I've prepared an exclusive collection for checkout:\n\n`;

    cart.forEach((item, index) => {
      message += `${index + 1}. *${item.product.name}*\n`;
      message += `   • Size: *${item.selectedSize}*\n`;
      message += `   • Velvet/Color: *${item.selectedColor.name}*\n`;
      message += `   • Quantity: *${item.quantity}*\n`;
      message += `   • Price: *₹${item.product.price.toLocaleString()}* each\n\n`;
    });

    message += `*💵 Est. Subtotal:* ₹${subtotal.toLocaleString()} (INR)\n\n`;
    message += `*👤 Concierge Details:*\n`;
    message += `• Name: ${customerName ? customerName : 'Valued Client'}\n`;
    if (customerAddress) {
      message += `• Delivery: ${customerAddress}\n`;
    }
    if (customNotes) {
      message += `• Custom Tailoring Notes: _${customNotes}_\n`;
    }
    
    message += `\n_Please confirm tailors availability and lead times. Thank you._`;

    // Encode URI
    const encodedText = encodeURIComponent(message);
    // WhatsApp number (Dummy luxury boutique coordinate)
    const whatsappNum = "+15550204747"; // Luxury Boutique Dummy Support
    const whatsappUrl = `https://wa.me/${whatsappNum}?text=${encodedText}`;

    window.open(whatsappUrl, '_blank');
    clearCart();
    setIsCartOpen(false);
    setIsCheckoutFormOpen(false);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-slate-950 z-50 cursor-pointer"
          />

          {/* Drawer Element */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35 }}
            className="fixed top-0 right-0 h-full w-full sm:max-w-md bg-white dark:bg-slate-900 shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <ShoppingBag size={20} className="text-luxury-gold" />
                <h2 className="font-serif text-lg font-bold text-slate-900 dark:text-white uppercase tracking-wider">Your Atelier Box</h2>
              </div>
              <button
                id="cart-close-btn"
                onClick={() => setIsCartOpen(false)}
                className="p-1 hover:text-luxury-gold dark:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                    <ShoppingBag size={24} className="text-slate-400" />
                  </div>
                  <div>
                    <h3 className="font-serif text-base font-semibold text-slate-900 dark:text-white">Your Box is Empty</h3>
                    <p className="text-xs text-slate-500 max-w-[200px] mx-auto mt-1">Discover elite designs to formulate your next exquisite appearance.</p>
                  </div>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="font-sans text-xs font-bold uppercase tracking-wider bg-slate-950 dark:bg-white text-white dark:text-slate-950 px-6 py-2.5 rounded-none border border-slate-950 hover:bg-transparent dark:hover:bg-transparent hover:text-slate-950 dark:hover:text-white transition-all duration-300"
                  >
                    Browse Collections
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <motion.div
                      layout
                      key={`${item.product.id}-${item.selectedSize}-${item.selectedColor.hex}`}
                      className="flex gap-4 p-3 bg-slate-50 dark:bg-slate-800/40 rounded-none border border-slate-100 dark:border-slate-800 group"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="w-20 h-24 object-cover border border-slate-200 dark:border-slate-700/50"
                      />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start gap-1">
                            <h4 className="font-serif text-xs font-bold text-slate-900 dark:text-white group-hover:text-luxury-gold transition-colors line-clamp-1">{item.product.name}</h4>
                            <button
                              onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor.hex)}
                              className="text-slate-400 hover:text-red-500 transition-colors p-0.5"
                              aria-label="Remove item"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                          
                          <div className="flex items-center gap-1.5 mt-1 text-[10px] text-slate-500 dark:text-slate-400">
                            <span className="font-serif italic bg-slate-200 dark:bg-slate-700 px-1.5 py-0.5 rounded-none font-medium">Size {item.selectedSize}</span>
                            <span className="inline-flex items-center gap-1">
                              <span className="w-2.5 h-2.5 rounded-full border border-slate-400" style={{ backgroundColor: item.selectedColor.hex }} />
                              {item.selectedColor.name}
                            </span>
                          </div>
                        </div>

                        <div className="flex justify-between items-center mt-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                          {/* Control items */}
                          <div className="flex items-center border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-850">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor.hex, item.quantity - 1)}
                              className="p-1 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 transition-colors"
                            >
                              <Minus size={10} />
                            </button>
                            <span className="px-2.5 font-mono text-xs text-slate-900 dark:text-white">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor.hex, item.quantity + 1)}
                              className="p-1 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 transition-colors"
                            >
                              <Plus size={10} />
                            </button>
                          </div>

                          <span className="font-mono text-xs font-semibold text-slate-900 dark:text-white">
                            ₹{(item.product.price * item.quantity).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Form with Interactive Checkout */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-slate-100 dark:border-slate-800 space-y-4 bg-slate-50 dark:bg-slate-950">
                {/* Accordion checkout */}
                {!isCheckoutFormOpen ? (
                  <div className="space-y-3">
                    <div className="flex justify-between items-center font-serif text-sm">
                      <span className="font-normal text-slate-500">Selected Couture:</span>
                      <span className="font-semibold text-slate-900 dark:text-white font-mono">{cart.length} items</span>
                    </div>
                    <div className="flex justify-between items-baseline font-serif">
                      <span className="font-bold text-slate-900 dark:text-white text-base">Atelier Total:</span>
                      <span className="font-semibold text-luxury-gold text-xl font-mono">₹{subtotal.toLocaleString()}</span>
                    </div>

                    <div className="flex items-center gap-1.5 p-2 bg-luxury-gold-cream dark:bg-slate-850 text-slate-700 dark:text-slate-300 rounded-none border border-luxury-gold/20 text-[10px]">
                      <Gift size={12} className="text-luxury-gold flex-shrink-0" />
                      <span>Complimentary hand-addressed card and premium box wrap included.</span>
                    </div>

                    <button
                      id="checkout-trigger-btn"
                      onClick={() => setIsCheckoutFormOpen(true)}
                      className="w-full font-sans text-xs font-bold uppercase tracking-widest bg-slate-950 dark:bg-white text-white dark:text-slate-950 py-3 text-center border border-slate-950 hover:bg-transparent dark:hover:bg-transparent hover:text-slate-950 dark:hover:text-white transition-all duration-300 shadow-lg"
                    >
                      Request Consult & Order
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleWhatsAppCheckout} className="space-y-3">
                    <div className="flex justify-between items-baseline">
                      <h4 className="font-serif text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">Bespoke Concierge details</h4>
                      <button
                        type="button"
                        onClick={() => setIsCheckoutFormOpen(false)}
                        className="text-[10px] text-slate-400 hover:text-luxury-gold underline uppercase font-bold"
                      >
                        Back
                      </button>
                    </div>

                    <div className="space-y-2">
                      <input
                        required
                        type="text"
                        placeholder="Your Full Name"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full font-sans text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-none border border-slate-200 dark:border-slate-850 px-3 py-2 focus:outline-none focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold placeholder-slate-450"
                      />
                      <input
                        type="text"
                        placeholder="Delivery/Hotel Coordinates (Optional)"
                        value={customerAddress}
                        onChange={(e) => setCustomerAddress(e.target.value)}
                        className="w-full font-sans text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-none border border-slate-200 dark:border-slate-850 px-3 py-2 focus:outline-none focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold placeholder-slate-450"
                      />
                      <textarea
                        placeholder="Sizing adjustments, waist alterations or special notes..."
                        value={customNotes}
                        onChange={(e) => setCustomNotes(e.target.value)}
                        rows={2}
                        className="w-full font-sans text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-none border border-slate-200 dark:border-slate-850 px-3 py-2 focus:outline-none focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold placeholder-slate-450 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      id="submit-whatsapp-order"
                      className="w-full font-sans text-xs font-bold uppercase tracking-widest bg-luxury-gold hover:bg-luxury-gold-dark text-slate-950 py-3 text-center transition-all duration-300 shadow-md flex items-center justify-center gap-2 border border-luxury-gold"
                    >
                      <Send size={12} /> Place Order via WhatsApp
                    </button>
                  </form>
                )}
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
