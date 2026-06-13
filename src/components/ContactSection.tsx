import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Clock, Send, Sparkles, CheckCircle } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    fittingDate: '',
    message: ''
  });

  const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    // Simulate submission to the client's agency
    setTimeout(() => {
      setIsSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        fittingDate: '',
        message: ''
      });
    }, 850);
  };

  return (
    <section id="contact" className="py-24 bg-transparent transition-colors duration-350 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <p className="font-mono text-[9px] font-bold tracking-[0.4em] text-luxury-gold uppercase mb-3">Atelier Appointments</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            Consult Our Artisans
          </h2>
          <div className="w-12 h-[1px] bg-luxury-gold mx-auto mb-4" />
          <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Book an exclusive fitting session at our flagship salon or request tailor-made custom color catalogs.
          </p>
        </div>

        {/* Contact Split Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left: Contact Info & Form Card (7 cols) */}
          <div className="lg:col-span-7 bg-white/80 dark:bg-slate-900/40 backdrop-blur-md p-8 sm:p-10 border border-slate-200/50 dark:border-white/10 flex flex-col justify-between shadow-xl">
            <AnimatePresence mode="wait">
              {!isSubmitSuccess ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6 text-left"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="font-sans text-[10px] font-bold uppercase tracking-wider text-slate-650 dark:text-slate-350">
                        Full Name *
                      </label>
                      <input
                        required
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Genevieve Sterling"
                        className="w-full font-sans text-xs bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm text-slate-900 dark:text-white rounded-none border border-slate-200/50 dark:border-white/10 px-4 py-3 focus:outline-none focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold placeholder-slate-450"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="font-sans text-[10px] font-bold uppercase tracking-wider text-slate-650 dark:text-slate-350">
                        Email Address *
                      </label>
                      <input
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="genevieve@editorial.fr"
                        className="w-full font-sans text-xs bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm text-slate-900 dark:text-white rounded-none border border-slate-200/50 dark:border-white/10 px-4 py-3 focus:outline-none focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold placeholder-slate-450"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="font-sans text-[10px] font-bold uppercase tracking-wider text-slate-650 dark:text-slate-350">
                        Contact Number (Optional)
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+33 6 5555 4235"
                        className="w-full font-sans text-xs bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm text-slate-900 dark:text-white rounded-none border border-slate-200/50 dark:border-white/10 px-4 py-3 focus:outline-none focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold placeholder-slate-450"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="font-sans text-[10px] font-bold uppercase tracking-wider text-slate-650 dark:text-slate-350">
                        Requested Fitting Date
                      </label>
                      <input
                        type="date"
                        value={formData.fittingDate}
                        onChange={(e) => setFormData({ ...formData, fittingDate: e.target.value })}
                        className="w-full font-sans text-xs bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm text-slate-900 dark:text-white rounded-none border border-slate-200/50 dark:border-white/10 px-4 py-3 focus:outline-none focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold text-slate-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="font-sans text-[10px] font-bold uppercase tracking-wider text-slate-650 dark:text-slate-350">
                      Bespoke Fitting Requirements / Custom Notes
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please details size preferences, custom color alterations, or fabrics requests like Banarasi katan silk or heavy zardozi embroidery..."
                      className="w-full font-sans text-xs bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm text-slate-900 dark:text-white rounded-none border border-slate-200/50 dark:border-white/10 px-4 py-3 focus:outline-none focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold placeholder-slate-450 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full font-sans text-xs font-bold uppercase tracking-widest bg-slate-950 dark:bg-white text-white dark:text-slate-950 py-3.5 text-center border border-slate-950 hover:bg-transparent dark:hover:bg-transparent hover:text-slate-950 dark:hover:text-white transition-all duration-300 shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send size={11} className="text-xxs" /> Submit Secure Fitting Request
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="contact-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-16 text-center h-full flex flex-col justify-center items-center space-y-4"
                >
                  <CheckCircle size={44} className="text-emerald-500 stroke-[1.5]" />
                  <div className="space-y-2">
                    <h3 className="font-serif text-base font-bold text-slate-900 dark:text-white">Formulate Session Confirmed</h3>
                    <p className="font-sans text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto leading-relaxed">
                      Thank you for contacting our atelier. A premium concierge lead representative will audit your sizing notes and reach you at <b>within 2 business hours</b> to verify availability.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsSubmitSuccess(false)}
                    className="font-sans text-[10px] font-bold uppercase tracking-widest bg-luxury-gold text-slate-950 px-6 py-2 border border-luxury-gold hover:bg-transparent hover:text-luxury-gold transition-all duration-300"
                  >
                    Send another request
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right: Map & Support coordinates (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Embedded Live Map */}
            <div className="relative h-64 sm:h-80 lg:h-full min-h-[240px] border border-slate-150 dark:border-slate-800 bg-slate-950">
              <iframe
                title="Google Maps Lafayette Paris"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14234.33152528734!2d75.8202575!3d26.9242981!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db140cdcbfe2b%3A0xe5eb6cba450bd9a0!2sJohri%20Bazar%2C%20Jaipur%2C%20Rajasthan%20302003!5e0!3m2!1sen!2sin!4v1718227000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full opacity-80 filter grayscale dark:invert-[0.9] dark:hue-rotate-[180deg]"
              ></iframe>
              <div className="absolute top-4 left-4 font-mono text-[9px] bg-slate-950 text-white border border-white/20 px-2.5 py-1 uppercase tracking-widest leading-none pointer-events-none">
                Atelier Flagship
              </div>
            </div>

            {/* Support Addresses */}
            <div className="bg-white/80 dark:bg-slate-900/40 backdrop-blur-md p-6 border border-slate-200/50 dark:border-white/10 text-left grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 shadow-xl">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-luxury-gold flex-shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <h4 className="font-serif text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Atelier Flagship</h4>
                  <p className="font-sans text-[11px] text-slate-500 leading-normal font-light">Shahi Boutique Mansion, Johri Bazar, <br />Jaipur, Rajasthan 302003, India</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone size={16} className="text-luxury-gold flex-shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <h4 className="font-serif text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Concierge Line</h4>
                  <p className="font-sans text-[11px] text-slate-500 leading-normal font-mono font-light">+33 (0) 1 42 82 34 56</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail size={16} className="text-luxury-gold flex-shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <h4 className="font-serif text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Email Inquiry</h4>
                  <p className="font-sans text-[11px] text-slate-500 leading-normal font-mono font-light">concierge@fashiondressstore.com</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock size={16} className="text-luxury-gold flex-shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <h4 className="font-serif text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Atelier Hours</h4>
                  <p className="font-sans text-[11px] text-slate-500 leading-normal font-light">Mon - Sat: 10:00 - 20:30 <br />Sunday: 11:00 - 20:00</p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
