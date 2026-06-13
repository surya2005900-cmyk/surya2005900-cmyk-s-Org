import React, { useState } from 'react';
import { galleryPhotos } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { X, ZoomIn, Eye, Heart, HeartOff } from 'lucide-react';

export const FashionGallery: React.FC = () => {
  const [lightboxImage, setLightboxImage] = useState<{ url: string; title: string; tag: string } | null>(null);
  const [likedPhotos, setLikedPhotos] = useState<Record<string, boolean>>({});

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedPhotos(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="gallery" className="py-24 bg-transparent transition-colors duration-350 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <p className="font-mono text-[9px] font-bold tracking-[0.4em] text-luxury-gold uppercase mb-3">Atelier Journals</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            Curated Fashion Gallery
          </h2>
          <div className="w-12 h-[1px] bg-luxury-gold mx-auto mb-4" />
          <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            A dynamic aesthetic catalog highlighting our fabrics in real-world styling layouts, runways, and atelier interior coordinates.
          </p>
        </div>

        {/* Masonry-style Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryPhotos.map((photo) => (
            <motion.div
              layout
              key={photo.id}
              onClick={() => setLightboxImage(photo)}
              className="break-inside-avoid relative overflow-hidden group cursor-pointer bg-slate-950 border border-slate-200/10 dark:border-white/10 shadow-xl rounded-none"
            >
              <img
                src={photo.url}
                alt={photo.title}
                referrerPolicy="no-referrer"
                className="w-full object-cover h-auto max-h-[500px] transition-transform duration-700 ease-out group-hover:scale-105 group-hover:opacity-75"
              />

              {/* Hover overlay metadata */}
              <div className="absolute inset-0 bg-slate-950/45 opacity-0 group-hover:opacity-100 transition-opacity duration-350 flex flex-col justify-between p-6">
                
                {/* Upper Tag Row */}
                <div className="flex justify-between items-center">
                  <span className="font-mono text-[9px] bg-luxury-gold text-slate-950 px-2 py-0.5 uppercase font-bold text-xxs tracking-widest">
                    {photo.tag}
                  </span>
                  
                  {/* Subtle Heart Like widget */}
                  <button
                    onClick={(e) => toggleLike(photo.id, e)}
                    className="p-1.5 bg-white/25 rounded-full text-white hover:text-red-500 hover:bg-white transition-all duration-300"
                    title="Like photo"
                  >
                    <Heart size={12} className={likedPhotos[photo.id] ? 'fill-red-500 text-red-500' : ''} />
                  </button>
                </div>

                {/* Lower Text block */}
                <div className="text-left space-y-1">
                  <h4 className="font-serif text-sm font-bold text-white tracking-wide">
                    {photo.title}
                  </h4>
                  <div className="flex items-center gap-1.5 text-[10px] text-slate-300 font-sans">
                    <ZoomIn size={12} className="text-luxury-gold text-xxs" />
                    <span>View high-resolution focus</span>
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox Focus Overlay */}
        <AnimatePresence>
          {lightboxImage && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Dark backdrop overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.85 }}
                exit={{ opacity: 0 }}
                onClick={() => setLightboxImage(null)}
                className="fixed inset-0 bg-slate-950 cursor-zoom-out"
              />

              {/* Box frame */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="relative max-w-3xl w-full bg-white dark:bg-slate-900/90 backdrop-blur-md overflow-hidden shadow-2xl z-10 border border-slate-200/50 dark:border-white/10"
              >
                {/* Close Button */}
                <button
                  onClick={() => setLightboxImage(null)}
                  className="absolute top-4 right-4 z-20 p-2 bg-black/70 hover:bg-black rounded-full text-white hover:text-luxury-gold transition-colors cursor-pointer"
                  aria-label="Close Lightbox"
                >
                  <X size={16} />
                </button>

                {/* Focused Image */}
                <div className="relative max-h-[75vh] w-full overflow-hidden bg-slate-950 flex items-center justify-center">
                  <img
                    src={lightboxImage.url}
                    alt={lightboxImage.title}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>

                {/* Lightbox Information Bar */}
                <div className="p-5 flex justify-between items-center text-left">
                  <div>
                    <span className="font-mono text-[8px] bg-slate-100 dark:bg-slate-800 text-luxury-gold px-2 py-0.5 rounded-none border border-slate-200 dark:border-slate-705 uppercase font-bold">
                      {lightboxImage.tag}
                    </span>
                    <h3 className="font-serif text-sm font-extrabold text-slate-950 dark:text-white mt-1.5">
                      {lightboxImage.title}
                    </h3>
                  </div>
                  <p className="font-sans text-[10px] text-slate-400">
                    Fashion Dress Store © Atelier 2026
                  </p>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
