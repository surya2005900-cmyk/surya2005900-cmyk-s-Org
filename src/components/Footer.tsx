import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { Instagram, Twitter, ArrowUpRight, Award, Mail, Sparkles, Send } from 'lucide-react';

export const Footer: React.FC = () => {
  const { triggerScrollToSection, setSelectedCategory } = useShop();
  const [emailValue, setEmailValue] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailValue) return;

    // Simulate private club subscription
    setTimeout(() => {
      setIsSubscribed(true);
      setEmailValue('');
    }, 700);
  };

  const currentYear = new Date().getFullYear();

  const handleQuickLink = (id: string) => {
    triggerScrollToSection(id);
  };

  const handleCategoryLink = (slug: 'men' | 'women' | 'kids') => {
    setSelectedCategory(slug);
    triggerScrollToSection('trending');
  };

  return (
    <footer className="bg-[#090D16] text-slate-400 font-sans border-t border-white/5 relative z-10">
      
      {/* Upper Newsletter Block */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          <div className="md:col-span-6 text-left space-y-2">
            <span className="font-mono text-[9px] font-bold tracking-[0.4em] text-luxury-gold uppercase block">Private Circle</span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-white leading-tight">Join Our Master Atelier List</h3>
            <p className="text-xs text-slate-500 leading-relaxed font-light max-w-sm">
              Receive private access to seasonal catalogs, limited silhouette collections, and VIP private-fitting invitations before public release.
            </p>
          </div>

          <div className="md:col-span-6">
            {!isSubscribed ? (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5">
                <input
                  required
                  type="email"
                  value={emailValue}
                  onChange={(e) => setEmailValue(e.target.value)}
                  placeholder="Enter your VIP email address..."
                  className="flex-1 font-sans text-xs bg-[#0F172A]/50 backdrop-blur-sm text-white rounded-none border border-white/10 px-4 py-3.5 focus:outline-none focus:border-luxury-gold placeholder-slate-500"
                />
                <button
                  type="submit"
                  className="px-6 py-3.5 bg-luxury-gold hover:bg-luxury-gold-dark text-slate-950 font-sans text-xs font-bold uppercase tracking-wider transition-colors duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send size={11} /> Subscribe
                </button>
              </form>
            ) : (
              <div className="p-4 bg-luxury-gold/5 border border-luxury-gold/30 text-left flex items-center gap-3">
                <Sparkles size={16} className="text-luxury-gold flex-shrink-0 animate-pulse" />
                <div className="space-y-0.5">
                  <h4 className="font-serif text-xs font-bold text-white">Welcome to the Private Circle</h4>
                  <p className="text-[10px] text-slate-500">Your email has been registered. You will receive private salon coordinates shortly.</p>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Main Footer Column Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 text-left">
          
          {/* Col 1: Brand details (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h2 className="font-serif text-xl tracking-wider font-extrabold flex items-center gap-1 text-white">
                SHAHI <span className="text-luxury-gold italic">ATELIER</span>
              </h2>
              <p className="text-[8px] uppercase tracking-[0.3em] font-mono text-slate-500 mt-1">Indian Royal Boutique</p>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-500 font-light max-w-xs">
              Meticulously sourcing, designing, and handcrafting premium dresses and majestic heritage couture. Guided by over three decades of timeless royal Indian craftsmanship.
            </p>

            {/* Social arrays */}
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-slate-900 flex items-center justify-center hover:border-luxury-gold hover:text-luxury-gold transition-colors text-slate-500"
                aria-label="Instagram Profile"
              >
                <Instagram size={13} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-slate-900 flex items-center justify-center hover:border-luxury-gold hover:text-luxury-gold transition-colors text-slate-500"
                aria-label="Twitter Profile"
              >
                <Twitter size={13} />
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-slate-900 flex items-center justify-center hover:border-luxury-gold hover:text-luxury-gold transition-colors text-slate-500"
                aria-label="Pinterest Profile"
              >
                <Mail size={13} />
              </a>
            </div>
          </div>

          <div className="hidden lg:block lg:col-span-1" />

          {/* Col 2: Atelier links (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif text-xs font-bold text-white uppercase tracking-wider">The Atelier</h4>
            <ul className="space-y-2.5 text-[11px] font-medium uppercase tracking-wider text-slate-500">
              <li>
                <button onClick={() => handleQuickLink('home')} className="hover:text-luxury-gold transition-colors text-left cursor-pointer">
                  Main Entry
                </button>
              </li>
              <li>
                <button onClick={() => handleQuickLink('collections')} className="hover:text-luxury-gold transition-colors text-left cursor-pointer">
                  Featured collections
                </button>
              </li>
              <li>
                <button onClick={() => handleQuickLink('trending')} className="hover:text-luxury-gold transition-colors text-left cursor-pointer">
                  Trending haute
                </button>
              </li>
              <li>
                <button onClick={() => handleQuickLink('gallery')} className="hover:text-luxury-gold transition-colors text-left cursor-pointer">
                  Curated gallery
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Boutique collections (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif text-xs font-bold text-white uppercase tracking-wider">Couture Categories</h4>
            <ul className="space-y-2.5 text-[11px] font-medium uppercase tracking-wider text-slate-500">
              <li>
                <button onClick={() => handleCategoryLink('women')} className="hover:text-luxury-gold transition-colors text-left cursor-pointer">
                  Women's garments
                </button>
              </li>
              <li>
                <button onClick={() => handleCategoryLink('men')} className="hover:text-luxury-gold transition-colors text-left cursor-pointer">
                  Men's suitings
                </button>
              </li>
              <li>
                <button onClick={() => handleCategoryLink('kids')} className="hover:text-luxury-gold transition-colors text-left cursor-pointer">
                  Petite Luxe kids
                </button>
              </li>
              <li>
                <button onClick={() => handleQuickLink('why-choose-us')} className="hover:text-luxury-gold transition-colors text-left cursor-pointer">
                  Our workmanship
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Corporate support details (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-xs font-bold text-white uppercase tracking-wider">Inquiries & Support</h4>
            <ul className="space-y-3.5 text-[11px] text-slate-500 leading-relaxed font-light">
              <li className="flex items-start gap-2.5">
                <span className="text-luxury-gold text-xxs font-semibold uppercase tracking-widest font-mono">TEL:</span>
                 <span className="font-mono text-slate-300 hover:text-luxury-gold inline-block transition-colors">+91 141 257 0204</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-luxury-gold text-xxs font-semibold uppercase tracking-widest font-mono">ADD:</span>
                <span className="text-slate-350 leading-snug">Shahi Boutique Mansion, Johri Bazar, <br />Jaipur, Rajasthan 302003, India</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-luxury-gold text-xxs-bold font-semibold uppercase tracking-widest font-mono">SUPPORT:</span>
                <span className="font-mono text-slate-300 hover:text-luxury-gold inline-block transition-colors underline">concierge@shahi-atelier.in</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Extreme Bottom Bar */}
      <div className="bg-[#060910] border-t border-white/5 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-slate-600 font-mono tracking-wider">
          <p>SHAHI ATELIER SHOP © {currentYear} ATELIER. ALL WORLDWIDE RIGHTS RESERVED.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-luxury-gold transition-all cursor-help">PRIVACY PROTOCOL</span>
            <span className="hover:text-luxury-gold transition-all cursor-help">SARTORIAL MANDATE</span>
            <span className="hover:text-luxury-gold transition-all cursor-help text-luxury-gold inline-flex items-center gap-1">
              Atelier Boutique <ArrowUpRight size={10} />
            </span>
          </div>
        </div>
      </div>

    </footer>
  );
};
