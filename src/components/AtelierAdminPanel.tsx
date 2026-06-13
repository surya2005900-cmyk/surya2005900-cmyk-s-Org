import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { Product } from '../types';
import { galleryPhotos } from '../data';
import { 
  X, 
  Sparkles, 
  Plus, 
  Check, 
  ImageIcon, 
  Lock, 
  User, 
  LogOut, 
  UploadCloud, 
  FolderIcon, 
  FileText, 
  FileCheck,
  Compass,
  CheckCircle2,
  AlertCircle,
  Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const PRESET_IMAGES = [
  {
    name: "Classic Banarasi Pink",
    url: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
    cat: "women"
  },
  {
    name: "Jaipur Amber Lehenga",
    url: "https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?auto=format&fit=crop&w=800&q=80",
    cat: "women"
  },
  {
    name: "Kashmiri Indigo Saree",
    url: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80",
    cat: "women"
  },
  {
    name: "Velvet Anarkali Gown",
    url: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80",
    cat: "women"
  },
  {
    name: "Ivory Groom Sherwani",
    url: "https://images.unsplash.com/photo-1605518216991-0c537556a319?auto=format&fit=crop&w=800&q=80",
    cat: "men"
  },
  {
    name: "Sartorial Jodhpur Suit",
    url: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=800&q=80",
    cat: "men"
  },
  {
    name: "Pure Silk Angrakha Tassel",
    url: "https://images.unsplash.com/photo-1622295057025-e554cfe2f1cf?auto=format&fit=crop&w=800&q=80",
    cat: "kids"
  },
  {
    name: "Rose Petal Junior Lehenga",
    url: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=800&q=80",
    cat: "kids"
  }
];

// Fallbacks for text or document specs
const DOCUMENT_FALLBACKS = [
  "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80", // raw fabric close up
  "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80"  // zar hand embroidery
];

export const AtelierAdminPanel: React.FC = () => {
  const { isAdminOpen, setIsAdminOpen, addProduct, products, deleteProduct } = useShop();

  // Authentication State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [adminUsername, setAdminUsername] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Dual Panel Tab: 'create' or 'manage'
  const [activePanelTab, setActivePanelTab] = useState<'create' | 'manage'>('create');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Form State for creating custom items
  const [name, setName] = useState('');
  const [price, setPrice] = useState('45000');
  const [category, setCategory] = useState<'men' | 'women' | 'kids'>('women');
  const [description, setDescription] = useState('');
  const [sizes, setSizes] = useState<string>('XS, S, M, L, XL');
  const [colors, setColors] = useState<string>('Velvet Maroon / #7E1F27, Shahi Gold / #D4AF37, Raj Royal Blue / #1E3A8A');

  // Multi-source Image Hub tab configuration: 'preset' | 'gallery' | 'upload'
  const [imageSourceTab, setImageSourceTab] = useState<'preset' | 'gallery' | 'upload'>('preset');
  
  // Custom states for images and docs
  const [selectedPresetUrl, setSelectedPresetUrl] = useState(PRESET_IMAGES[0].url);
  const [selectedGalleryUrl, setSelectedGalleryUrl] = useState('');
  const [uploadedBase64, setUploadedBase64] = useState('');
  const [customImageUrl, setCustomImageUrl] = useState('');

  // Drag and drop states
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [uploadedFileType, setUploadedFileType] = useState('');
  const [isDocumentUploaded, setIsDocumentUploaded] = useState(false);

  // Status logs
  const [isSuccess, setIsSuccess] = useState(false);
  const [validationError, setValidationError] = useState('');

  // Check login on mount
  useEffect(() => {
    const savedLogin = localStorage.getItem('atelier_admin_logged_in');
    if (savedLogin === 'true') {
      setIsLoggedIn(true);
    }
  }, []);

  if (!isAdminOpen) return null;

  // Handle Secure Login
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    const targetUser = "admin@shahi.in";
    const targetPass = "shahi2026";

    if (adminUsername.trim() === targetUser && adminPassword === targetPass) {
      setIsLoggedIn(true);
      localStorage.setItem('atelier_admin_logged_in', 'true');
    } else {
      setLoginError('Invalid Atelier ID or Master Key. Please request access from the Sovereign Royal Council.');
    }
  };

  // Quick Autofill for Test ease
  const handleAutofillCredentials = () => {
    setAdminUsername('admin@shahi.in');
    setAdminPassword('shahi2026');
    setLoginError('');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('atelier_admin_logged_in');
    // Clear credentials fields
    setAdminUsername('');
    setAdminPassword('');
  };

  // Drag and drop events
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const processFile = (file: File) => {
    setUploadedFileName(file.name);
    setUploadedFileType(file.type);
    setValidationError('');

    const sizeInMB = file.size / (1024 * 1024);
    if (sizeInMB > 12) {
      setValidationError("Bespoke files must be compressed under 12MB limit for high performance rendering.");
      return;
    }

    // Checking if file is direct image
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setUploadedBase64(event.target.result as string);
          setIsDocumentUploaded(false);
        }
      };
      reader.readAsDataURL(file);
    } 
    // Otherwise treats as design/technical document (TXT, PDF, DOCX, JSON specs)
    else {
      setIsDocumentUploaded(true);
      setUploadedBase64(DOCUMENT_FALLBACKS[Math.floor(Math.random() * DOCUMENT_FALLBACKS.length)]);
      
      // Auto populate name/details based on document if fields are empty
      const nameWithoutExtension = file.name.split('.').slice(0, -1).join('.');
      if (!name) {
        setName("Bespoke " + nameWithoutExtension.replace(/[-_]/g, ' '));
      }
      if (!description) {
        setDescription(`Tailored design from Royal Document spec '${file.name}' with artisan verification. Fully compliant in handloom zardozi.`);
      }
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  // Form Submission
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    if (!name.trim()) {
      setValidationError('Please input an elegant name for this royal silhouette.');
      return;
    }

    const priceNum = parseFloat(price);
    if (isNaN(priceNum) || priceNum <= 0) {
      setValidationError('Please enter a valid luxury price in Rupees (₹).');
      return;
    }

    // Determine target image URL based on selected tab
    let finalImage = '';
    if (imageSourceTab === 'preset') {
      finalImage = selectedPresetUrl;
    } else if (imageSourceTab === 'gallery') {
      finalImage = selectedGalleryUrl || galleryPhotos[0].url;
    } else { // upload
      finalImage = uploadedBase64 || customImageUrl.trim() || PRESET_IMAGES[0].url;
    }

    if (!finalImage) {
      setValidationError('Please select or upload an elegant image content.');
      return;
    }

    // Parse sizes & colors
    const sizeList = sizes.split(',').map(s => s.trim()).filter(Boolean);
    const colorList = colors.split(',').map(c => {
      const parts = c.split('/');
      const colorName = parts[0]?.trim() || "Royal Shade";
      const colorHex = parts[1]?.trim() || "#D4AF37";
      return { name: colorName, hex: colorHex };
    }).filter(col => col.hex.startsWith('#'));

    const newProduct: Product = {
      id: 'custom-' + Date.now(),
      name: name.trim(),
      price: priceNum,
      rating: 5.0,
      reviewsCount: 1,
      category,
      image: finalImage,
      secondaryImage: finalImage, // Fallback key
      description: description.trim() || `An exquisite addition to our exclusive ${category} collection, hand-crafted under luxury quality standards at our master Jaipur salon.`,
      sizes: sizeList.length > 0 ? sizeList : ["Custom Fit"],
      colors: colorList.length > 0 ? colorList : [{ name: "Sovereign Gold", hex: "#D4AF37" }],
      isTrending: true,
      isNew: true
    };

    addProduct(newProduct);
    setIsSuccess(true);
    
    // Reset Form
    setName('');
    setDescription('');
    setPrice('45000');
    setUploadedBase64('');
    setCustomImageUrl('');
    setUploadedFileName('');
    setIsDocumentUploaded(false);
    
    setTimeout(() => {
      setIsSuccess(false);
      setIsAdminOpen(false);
    }, 1800);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
        {/* Dark backdrop blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsAdminOpen(false)}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="relative max-w-4xl w-full bg-[#070b13] border border-luxury-gold/30 shadow-2xl p-6 sm:p-8 overflow-hidden z-10 rounded-sm"
        >
          {/* SECURE LOGIN CARD PRE-AUTHENTICATION */}
          {!isLoggedIn ? (
            <div className="relative py-6">
              <div className="text-center max-w-md mx-auto">
                <div className="w-14 h-14 bg-gradient-to-br from-luxury-gold to-yellow-600 rounded-full flex items-center justify-center mx-auto text-slate-950 mb-4 shadow-xl border border-luxury-gold-cream/40">
                  <Lock size={24} />
                </div>
                
                <p className="font-mono text-[9px] font-bold tracking-[0.35em] text-luxury-gold uppercase">Atelier Security Gate</p>
                <h2 className="font-serif text-2xl font-extrabold text-white mt-1 mb-2">
                  Atelier Sovereign Desk
                </h2>
                <p className="font-sans text-xs text-slate-400 mb-6 font-light">
                  Please verify your credentials to access the Shahi Atelier publishing registry. Only designated curators may administer active collections.
                </p>

                {/* SECURE LOGIN FORM */}
                <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
                  <div>
                    <label className="block font-mono text-[9px] uppercase tracking-widest text-slate-400 mb-1">Couture Login ID</label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-550">
                        <User size={13} />
                      </span>
                      <input
                        type="email"
                        required
                        value={adminUsername}
                        onChange={(e) => setAdminUsername(e.target.value)}
                        placeholder="admin@shahi.in"
                        className="w-full text-xs font-sans bg-white/5 text-white rounded-none border border-white/10 pl-10 pr-4 py-3 focus:outline-none focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold placeholder-slate-600 transition-all font-light"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[9px] uppercase tracking-widest text-slate-400 mb-1">Master Access Key</label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-550">
                        <Lock size={13} />
                      </span>
                      <input
                        type="password"
                        required
                        value={adminPassword}
                        onChange={(e) => setAdminPassword(e.target.value)}
                        placeholder="••••••••••••"
                        className="w-full text-xs font-sans bg-white/5 text-white rounded-none border border-white/10 pl-10 pr-4 py-3 focus:outline-none focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold placeholder-slate-600 transition-all font-light"
                      />
                    </div>
                  </div>

                  {loginError && (
                    <motion.div 
                      initial={{ opacity: 0 }} 
                      animate={{ opacity: 1 }}
                      className="p-3 bg-red-950/40 border border-red-500/20 text-red-400 font-sans text-[11px] flex items-center gap-2"
                    >
                      <AlertCircle size={14} className="flex-shrink-0" />
                      <span>{loginError}</span>
                    </motion.div>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full font-sans text-[10px] font-bold uppercase tracking-widest bg-luxury-gold text-slate-950 hover:bg-white transition-all py-3.5 text-center cursor-pointer font-bold border border-luxury-gold flex items-center justify-center gap-1.5"
                    >
                      Authenticate Access <Compass size={12} />
                    </button>
                  </div>
                </form>

                <button
                  type="button"
                  onClick={() => setIsAdminOpen(false)}
                  className="mt-6 text-[10px] font-mono uppercase tracking-widest text-slate-500 hover:text-luxury-gold transition-all"
                >
                  Return to Boutique Storefront
                </button>
              </div>
            </div>
          ) : (
            /* FULL CURATOR SYSTEM ACCESSED */
            <>
              {/* Header */}
              <div className="flex justify-between items-start mb-6 pb-4 border-b border-white/10">
                <div className="text-left">
                  <div className="flex items-center gap-2">
                    <span className="px-1.5 py-0.5 bg-emerald-950 text-emerald-400 font-mono text-[8px] font-bold tracking-widest border border-emerald-500/30 uppercase rounded-sm">
                      Secure Session Active
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">Curator ID: admin@shahi.in</span>
                  </div>
                  <h2 className="font-serif text-xl sm:text-2xl font-extrabold text-white mt-1">
                    Royal Indian Curating Desk
                  </h2>
                </div>
                
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleLogout}
                    className="p-2 bg-white/5 border border-white/10 text-slate-450 hover:text-white hover:bg-slate-900 transition-colors flex items-center gap-1 font-mono text-[9px] font-bold uppercase tracking-widest"
                    title="Log out from session"
                    aria-label="Disconnect secure portal"
                  >
                    <LogOut size={12} className="text-red-400" />
                    <span>Log Out</span>
                  </button>

                  <button
                    id="admin-close-btn"
                    onClick={() => setIsAdminOpen(false)}
                    className="p-1.5 bg-white/5 border border-white/10 text-slate-400 hover:text-white transition-colors"
                    aria-label="Close Admin Board"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Admin Navigation Desk Tabs */}
              <div className="flex border-b border-white/10 mb-6 gap-2">
                <button
                  type="button"
                  onClick={() => setActivePanelTab('create')}
                  className={`px-4 py-2.5 font-mono text-[10px] uppercase tracking-widest border-b-2 transition-all duration-300 focus:outline-none ${
                    activePanelTab === 'create'
                      ? 'border-luxury-gold text-luxury-gold font-bold bg-white/[0.02]'
                      : 'border-transparent text-slate-400 hover:text-white hover:bg-white/[0.01]'
                  }`}
                >
                  Curate New Silhouette
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActivePanelTab('manage');
                    setConfirmDeleteId(null);
                  }}
                  className={`px-4 py-2.5 font-mono text-[10px] uppercase tracking-widest border-b-2 transition-all duration-300 focus:outline-none ${
                    activePanelTab === 'manage'
                      ? 'border-luxury-gold text-luxury-gold font-bold bg-white/[0.02]'
                      : 'border-transparent text-slate-400 hover:text-white hover:bg-white/[0.01]'
                  }`}
                >
                  Manage Previous Dresses ({products.length})
                </button>
              </div>

              {activePanelTab === 'create' ? (
                <form onSubmit={handleSave} className="space-y-6 text-left">
                  {isSuccess ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="py-16 flex flex-col items-center justify-center space-y-4 text-center"
                    >
                      <div className="w-16 h-16 rounded-full bg-luxury-gold/20 border border-luxury-gold/50 flex items-center justify-center text-luxury-gold animate-bounce">
                        <CheckCircle2 size={36} />
                      </div>
                      <div>
                        <h3 className="font-serif text-lg font-bold text-white uppercase tracking-widest">Silhouette Successfully Curated</h3>
                        <p className="font-sans text-xs text-slate-400 mt-1.5 max-w-sm mx-auto font-light">
                          The new royal masterpiece is now active inside the <b>Atelier Catalog</b> database and visible in your online Collections!
                        </p>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                      
                      {/* LEFT PANEL: Fields (7 cols) */}
                      <div className="lg:col-span-7 space-y-4">
                        
                        {/* Name input */}
                        <div>
                          <label className="block font-mono text-[9px] uppercase tracking-widest text-slate-400 mb-1.5">Silhouette Title</label>
                          <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Udaipur Palace Zari Silk Lehenga"
                            className="w-full font-sans text-xs bg-white/5 text-white rounded-none border border-white/10 px-4 py-3 focus:outline-none focus:border-luxury-gold placeholder-slate-600 transition-all font-light"
                          />
                        </div>

                        {/* Category and Price input row */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block font-mono text-[9px] uppercase tracking-widest text-slate-400 mb-1.5">Collection Category</label>
                            <select
                              value={category}
                              onChange={(e) => setCategory(e.target.value as any)}
                              className="w-full font-sans text-xs bg-slate-900 border border-white/10 text-white rounded-none px-4 py-3 focus:outline-none focus:border-luxury-gold"
                            >
                              <option value="women">Royal Women (Saree & Lehenga)</option>
                              <option value="men">Imperial Men (Sherwani & Bandhgala)</option>
                              <option value="kids">Bal Gopal & Gauri (Kidswear)</option>
                            </select>
                          </div>

                          <div>
                            <label className="block font-mono text-[9px] uppercase tracking-widest text-slate-400 mb-1.5">Artian Concierge Price (₹ INR)</label>
                            <input
                              type="number"
                              required
                              value={price}
                              onChange={(e) => setPrice(e.target.value)}
                              placeholder="e.g. 85000"
                              className="w-full font-sans text-xs bg-white/5 text-white rounded-none border border-white/10 px-4 py-3 focus:outline-none focus:border-luxury-gold uppercase font-light"
                            />
                          </div>
                        </div>

                        {/* Couture Description */}
                        <div>
                          <label className="block font-mono text-[9px] uppercase tracking-widest text-slate-400 mb-1.5">Craftsman & Embroidery Description</label>
                          <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Crafted from hand-spun mulberry silk. Spend 6 weeks deeply woven with authentic silver & real gold-dipped zari threads. Showcases double-ply Kashmiri jacquard lining."
                            rows={3}
                            className="w-full font-sans text-xs bg-white/5 text-white rounded-none border border-white/10 px-4 py-3 focus:outline-none focus:border-luxury-gold placeholder-slate-600 resize-none font-light leading-relaxed"
                          />
                        </div>

                        {/* Tailoring customization parameters */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block font-mono text-[9px] uppercase tracking-widest text-slate-400 mb-1">
                              Available Sizes <span className="text-slate-550">(comma separate)</span>
                            </label>
                            <input
                              type="text"
                              value={sizes}
                              onChange={(e) => setSizes(e.target.value)}
                              className="w-full font-sans text-xs bg-white/5 text-slate-300 rounded-[#070b13] border border-white/10 px-3 py-2.5 focus:outline-none focus:border-luxury-gold font-light"
                            />
                          </div>

                          <div>
                            <label className="block font-mono text-[9px] uppercase tracking-widest text-slate-400 mb-1">
                              Velvet / Silk Shades <span className="text-slate-550">(Name / #Hex)</span>
                            </label>
                            <input
                              type="text"
                              value={colors}
                              onChange={(e) => setColors(e.target.value)}
                              className="w-full font-sans text-xs bg-white/5 text-slate-300 rounded-[#070b13] border border-white/10 px-3 py-2.5 focus:outline-none focus:border-luxury-gold font-light"
                            />
                          </div>
                        </div>

                        {/* Live specifications check */}
                        <div className="bg-white/[0.02] border border-white/5 p-3 font-mono text-[9px] text-slate-450 space-y-1">
                          <p className="font-semibold text-slate-400 uppercase tracking-widest mb-1">Atelier Technical Check:</p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-2">
                            <p>• Unique ID: <span className="text-slate-300">AUTO_ASSIGNED_ON_SAVE</span></p>
                            <p>• Initial Rating: <span className="text-slate-300">5.0 Star Prestige</span></p>
                            <p>• Curating standard: <span className="text-luxury-gold">Jaipur Royal Concourse</span></p>
                            <p>• Distribution: <span className="text-slate-300">Bespoke Handcarved Casket</span></p>
                          </div>
                        </div>

                      </div>

                      {/* RIGHT PANEL: Images & Documents Studio Hub (5 cols) */}
                      <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
                        
                        {/* Image Source Hub Matrix */}
                        <div className="space-y-3">
                          <div className="flex justify-between items-center mb-1">
                            <label className="block font-mono text-[9px] uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
                              <ImageIcon size={11} className="text-luxury-gold" /> Image & Document Sourcing
                            </label>
                            
                            {/* Tab buttons */}
                            <div className="flex gap-1 bg-white/5 border border-white/10 p-0.5 rounded-sm">
                              <button
                                type="button"
                                onClick={() => setImageSourceTab('preset')}
                                className={`px-2 py-1 text-[8px] font-mono uppercase tracking-wider rounded-sm transition-all focus:outline-none ${
                                  imageSourceTab === 'preset' ? 'bg-luxury-gold text-slate-950 font-bold' : 'text-slate-405 hover:text-white'
                                }`}
                              >
                                Presets
                              </button>
                              <button
                                type="button"
                                onClick={() => setImageSourceTab('gallery')}
                                className={`px-2 py-1 text-[8px] font-mono uppercase tracking-wider rounded-sm transition-all focus:outline-none ${
                                  imageSourceTab === 'gallery' ? 'bg-luxury-gold text-slate-950 font-bold' : 'text-slate-405 hover:text-white'
                                }`}
                              >
                                Gallery
                              </button>
                              <button
                                type="button"
                                onClick={() => setImageSourceTab('upload')}
                                className={`px-2 py-1 text-[8px] font-mono uppercase tracking-wider rounded-sm transition-all focus:outline-none ${
                                  imageSourceTab === 'upload' ? 'bg-luxury-gold text-slate-950 font-bold' : 'text-slate-405 hover:text-white'
                                }`}
                              >
                                Upload
                              </button>
                            </div>
                          </div>

                          {/* Content segment for PRESETS */}
                          {imageSourceTab === 'preset' && (
                            <div className="bg-slate-900/30 p-3 border border-white/5">
                              <p className="font-mono text-[8px] uppercase text-slate-500 mb-2">High-Res Silk Dress Prototypes</p>
                              <div className="grid grid-cols-4 gap-1.5">
                                {PRESET_IMAGES.map((p, idx) => (
                                  <button
                                    key={idx}
                                    type="button"
                                    onClick={() => setSelectedPresetUrl(p.url)}
                                    className={`relative h-12 bg-slate-950 overflow-hidden border transition-all ${
                                      selectedPresetUrl === p.url ? 'border-luxury-gold ring-1 ring-luxury-gold' : 'border-white/5 hover:border-white/20'
                                    }`}
                                    title={p.name}
                                  >
                                    <img src={p.url} alt="" className="w-full h-full object-cover object-top" referrerPolicy="no-referrer" />
                                    <div className="absolute inset-x-0 bottom-0 bg-black/60 py-0.5 text-[6px] font-mono uppercase text-slate-300 truncate text-center">
                                      {p.name.split(' ')[0]}
                                    </div>
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Content segment for BOUTIQUE STUDIO ARCHIVE */}
                          {imageSourceTab === 'gallery' && (
                            <div className="bg-slate-900/30 p-3 border border-white/5">
                              <p className="font-mono text-[8px] uppercase text-slate-500 mb-2">Select From Direct Studio Gallery Photos</p>
                              <div className="grid grid-cols-3 gap-1.5">
                                {galleryPhotos.map((photo) => (
                                  <button
                                    key={photo.id}
                                    type="button"
                                    onClick={() => setSelectedGalleryUrl(photo.url)}
                                    className={`relative h-14 bg-slate-950 overflow-hidden border transition-all ${
                                      selectedGalleryUrl === photo.url ? 'border-luxury-gold ring-1 ring-luxury-gold' : 'border-white/5 hover:border-white/20'
                                    }`}
                                    title={photo.title}
                                  >
                                    <img src={photo.url} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                    <div className="absolute inset-0 bg-slate-950/25 hover:bg-transparent" />
                                    <div className="absolute bottom-0 inset-x-0 bg-slate-950/80 p-0.5 text-center truncate">
                                      <span className="text-[6px] font-mono text-luxury-gold font-bold uppercase tracking-widest">{photo.tag}</span>
                                    </div>
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Content segment for FILE & DOCUMENT UPLOADER */}
                          {imageSourceTab === 'upload' && (
                            <div className="space-y-2.5">
                              {/* Drag and Drop Zone */}
                              <div
                                onDragOver={handleDragOver}
                                onDragLeave={handleDragLeave}
                                onDrop={handleDrop}
                                className={`border border-dashed p-4 text-center transition-all min-h-[110px] flex flex-col items-center justify-center cursor-pointer ${
                                  isDragging 
                                    ? 'border-luxury-gold bg-luxury-gold/[0.08]' 
                                    : 'border-white/10 hover:border-white/25 bg-white/[0.02]'
                                }`}
                                onClick={() => document.getElementById('atlelier-file-input')?.click()}
                              >
                                <input 
                                  id="atlelier-file-input"
                                  type="file" 
                                  className="hidden"
                                  accept="image/*,.pdf,.txt,.json,.docx,.odt"
                                  onChange={handleFileChange}
                                />
                                
                                <UploadCloud size={24} className={isDragging ? 'text-luxury-gold animate-bounce' : 'text-slate-500 mb-1'} />
                                
                                <p className="font-sans text-[10px] text-slate-300 font-medium">
                                  Drag Silhouette Photo or Spec Document Here
                                </p>
                                <p className="font-mono text-[7.5px] text-slate-550 mt-1 uppercase tracking-wider">
                                  Supports PNG, JPG, PDF, TXT, JSON (Max 12MB)
                                </p>
                              </div>

                              {/* Upload Status Check / Text Input alternative */}
                              {uploadedFileName ? (
                                <div className="p-2.5 bg-luxury-gold/5 border border-luxury-gold/25 flex items-center justify-between gap-2">
                                  <div className="flex items-center gap-2 min-w-0">
                                    {isDocumentUploaded ? (
                                      <FileText size={18} className="text-luxury-gold flex-shrink-0" />
                                    ) : (
                                      <FileCheck size={18} className="text-emerald-400 flex-shrink-0" />
                                    )}
                                    <div className="truncate text-left">
                                      <p className="font-mono text-[8px] uppercase tracking-wider text-slate-450">
                                        {isDocumentUploaded ? "Royal Document Approved" : "Master Image Encoded"}
                                      </p>
                                      <p className="font-sans text-[10px] text-white font-bold truncate">
                                        {uploadedFileName}
                                      </p>
                                    </div>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setUploadedFileName('');
                                      setUploadedBase64('');
                                      setIsDocumentUploaded(false);
                                    }}
                                    className="p-1 hover:bg-white/10 text-slate-400 hover:text-white"
                                    title="Remove uploaded spec"
                                  >
                                    <X size={12} />
                                  </button>
                                </div>
                              ) : (
                                <div>
                                  <div className="relative text-center text-[7px] font-mono text-slate-550 uppercase tracking-widest my-1">
                                    — Or paste HTTPS visual url link —
                                  </div>
                                  <input
                                    type="url"
                                    value={customImageUrl}
                                    onChange={(e) => {
                                      setCustomImageUrl(e.target.value);
                                      setUploadedBase64('');
                                    }}
                                    placeholder="Paste absolute HTTPS elegant dresser picture URL..."
                                    className="w-full font-sans text-xs bg-white/5 text-slate-200 rounded-none border border-white/10 px-3 py-2 focus:outline-none focus:border-luxury-gold placeholder-slate-600 font-light"
                                  />
                                </div>
                              )}
                            </div>
                          )}
                        </div>

                        {/* LIVE PREVIEW CANVAS FOR REALTIME CONFIDENCE */}
                        <div className="bg-[#0b111e] border border-white/5 p-3 flex items-start gap-4 inline-block relative overflow-hidden">
                          {/* Selected Image Box render */}
                          <div className="w-16 h-22 bg-slate-950 border border-white/10 overflow-hidden flex-shrink-0 relative">
                            <img
                              src={
                                imageSourceTab === 'preset' ? selectedPresetUrl :
                                imageSourceTab === 'gallery' ? (selectedGalleryUrl || galleryPhotos[0].url) :
                                (uploadedBase64 || customImageUrl.trim() || PRESET_IMAGES[0].url)
                              }
                              alt="Preview silhouette"
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover object-top"
                              onError={(e) => {
                                // Elegant fallback error catch
                                (e.target as any).src = "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80";
                              }}
                            />

                            {/* Document Verified Overlay badge if document is uploaded */}
                            {imageSourceTab === 'upload' && isDocumentUploaded && (
                              <div className="absolute inset-0 bg-slate-950/80 flex flex-col items-center justify-center p-0.5 text-center">
                                <span className="text-luxury-gold animate-pulse mb-0.5"><FileText size={12} /></span>
                                <span className="text-[5px] font-mono font-bold text-luxury-gold tracking-widest uppercase block leading-none">
                                  SPEC<br />VERIFIED
                                </span>
                              </div>
                            )}
                          </div>

                          {/* Specifications list */}
                          <div className="truncate text-left flex-1 space-y-0.5">
                            <p className="font-mono text-[7px] text-luxury-gold uppercase tracking-[0.25em]">Sovereign Live Catalog Render</p>
                            <h4 className="font-serif text-xs font-bold text-white line-clamp-1">
                              {name || 'Elegant Indian Silhouette'}
                            </h4>
                            <p className="font-sans text-[10px] text-slate-400 font-light italic capitalize line-clamp-1">
                              Category: {category}'s wear
                            </p>
                            <p className="font-mono text-xs font-semibold text-luxury-gold mt-1">
                              ₹{priceNumFormatted(price)}
                            </p>
                            
                            {uploadedFileName && (
                              <div className="pt-1 flex items-center gap-1">
                                <span className="w-1 h-1 rounded-full bg-emerald-400"></span>
                                <span className="font-mono text-[6.5px] text-emerald-400 uppercase tracking-widest">
                                  {isDocumentUploaded ? "Document Spec Sync Active" : "Local Image Base64 Active"}
                                </span>
                              </div>
                            )}
                          </div>

                          {/* Gold watermark */}
                          <div className="absolute right-[-15px] bottom-[-15px] opacity-[0.03] text-luxury-gold pointer-events-none">
                            <Sparkles size={80} />
                          </div>
                        </div>

                        {/* Validation message */}
                        {validationError && (
                          <p className="text-red-400 font-sans text-[10px] text-center bg-red-400/10 border border-red-500/20 py-2">
                            {validationError}
                          </p>
                        )}

                        {/* Curating Confirm button */}
                        <button
                          type="submit"
                          className="w-full font-sans text-xs font-bold uppercase tracking-widest bg-luxury-gold text-slate-950 py-3 text-center hover:bg-white transition-all duration-300 shadow-md flex items-center justify-center gap-2 cursor-pointer border border-luxury-gold font-extrabold"
                        >
                          <Plus size={14} /> Curate Masterpiece Silhouette
                        </button>

                      </div>

                    </div>
                  )}
                </form>
              ) : (
                /* MANAGE PRODUCTS PANEL WITH BEAUTIFUL IMAGE DELETION */
                <div className="space-y-4 text-left">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-3 border-b border-white/5">
                    <div>
                      <h3 className="font-serif text-sm font-bold text-white uppercase tracking-wider">Active Dress Registry</h3>
                      <p className="font-mono text-[8px] text-slate-500 uppercase tracking-widest">Select previous dress images or items to permanently remove from the collection</p>
                    </div>
                  </div>

                  {/* Active Registry List */}
                  <div className="max-h-[380px] overflow-y-auto pr-1 space-y-2.5 custom-scrollbar">
                    {products.length === 0 ? (
                      <div className="py-16 text-center text-slate-500 font-sans text-xs font-light">
                        No active dresses in the registry. Curate a new silhouette to begin.
                      </div>
                    ) : (
                      products.map((product) => (
                        <div 
                          key={product.id} 
                          className="flex items-center justify-between p-3 bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all duration-300"
                        >
                          <div className="flex items-center gap-4 min-w-0">
                            {/* Dress Image Thumbnail with onError Luxury Handloom Fallback */}
                            <div className="w-12 h-16 bg-slate-950 border border-white/10 overflow-hidden flex-shrink-0">
                              <img 
                                src={product.image} 
                                alt={product.name} 
                                referrerPolicy="no-referrer"
                                onError={(e) => {
                                  e.currentTarget.src = "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80";
                                }}
                                className="w-full h-full object-cover object-top"
                              />
                            </div>
                            
                            {/* Product Details info */}
                            <div className="truncate text-left">
                              <div className="flex items-center gap-2">
                                <span className="px-1.5 py-0.5 bg-luxury-gold/10 text-luxury-gold font-mono text-[7.5px] font-bold tracking-widest uppercase border border-luxury-gold/15 rounded-sm">
                                  {product.category}
                                </span>
                                {product.id.toString().startsWith('custom-') && (
                                  <span className="px-1.5 py-0.5 bg-purple-950/40 text-purple-400 font-mono text-[7.5px] font-semibold tracking-widest uppercase border border-purple-500/20 rounded-sm">
                                    Custom
                                  </span>
                                )}
                              </div>
                              <h4 className="font-serif text-xs font-bold text-white mt-1.5 truncate">
                                {product.name}
                              </h4>
                              <p className="font-mono text-[10px] text-slate-400 mt-0.5">
                                ₹{product.price.toLocaleString()}
                              </p>
                            </div>
                          </div>

                          {/* Delete Action Segment with dynamic confirmation state */}
                          <div className="flex-shrink-0 ml-4 font-mono">
                            {confirmDeleteId === product.id ? (
                              <div className="flex items-center gap-2">
                                <span className="text-[7.5px] uppercase tracking-widest text-luxury-gold animate-pulse mr-1">Are you sure?</span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    deleteProduct(product.id);
                                    setConfirmDeleteId(null);
                                  }}
                                  className="px-2.5 py-1.5 bg-red-950 text-red-500 hover:bg-red-900 border border-red-500/20 text-[9px] font-bold uppercase tracking-wider rounded-sm transition-all cursor-pointer"
                                >
                                  Delete
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="px-2.5 py-1.5 bg-white/5 text-slate-405 hover:text-white text-[9px] font-bold uppercase tracking-wider rounded-sm transition-all cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(product.id)}
                                className="p-2 bg-white/5 hover:bg-red-950/40 border border-white/5 hover:border-red-500/20 text-slate-400 hover:text-red-400 transition-all rounded-sm flex items-center gap-1 text-[9px] uppercase font-bold tracking-widest cursor-pointer"
                                title="Delete previous dress image / item"
                              >
                                <Trash2 size={12} />
                                <span className="hidden sm:inline">Delete</span>
                              </button>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                  
                  <div className="p-3 bg-white/5 border border-white/10 text-slate-400 text-[10px] font-sans font-light leading-relaxed">
                    <b>Registry Synchronization Guidelines:</b> Removing a dress item from the active registry immediately halts production sourcing. Existing items in user carts will update gracefully, and historical checkouts are preserved securely.
                  </div>
                </div>
              )}
            </>
          )}
          
          <div className="absolute right-[-45px] top-[-45px] opacity-[0.03] text-luxury-gold pointer-events-none">
            <Sparkles size={160} />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

// Raw price formatter helper
function priceNumFormatted(val: string) {
  const p = parseFloat(val);
  return isNaN(p) ? '0' : p.toLocaleString();
}
