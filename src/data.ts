import { Product, Collection, Testimonial, WhyChooseUsItem } from './types';

export const collections: Collection[] = [
  {
    id: '1',
    slug: 'women',
    name: "Royal Indian Heritage",
    description: "Breathtaking hand-crafted bridal Lehengas, heirloom Banarasi silk sarees, and intricately embroidered Anarkalis.",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=805&q=80",
    count: 18
  },
  {
    id: '2',
    slug: 'men',
    name: "Imperial Sherwanis & Bandhgalas",
    description: "Bespoke Jodhpur bandhgalas, raw silk wedding sherwanis, and double-ply Jamevar luxury shawls.",
    image: "https://images.unsplash.com/photo-1605518216991-0c537556a319?auto=format&fit=crop&w=800&q=80",
    count: 12
  },
  {
    id: '3',
    slug: 'kids',
    name: "Bal Gopal & Gauri Festive",
    description: "Charming lightweight Angrakhas, pure silk dhotis, and organic cotton-muslin floral lehengas for children.",
    image: "https://images.unsplash.com/photo-1622295057025-e554cfe2f1cf?auto=format&fit=crop&w=800&q=80",
    count: 10
  }
];

export const products: Product[] = [
  {
    id: 'w1',
    name: "The Royal Banarasi Shahi Saree",
    price: 65000,
    rating: 5.0,
    reviewsCount: 34,
    category: 'women',
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80",
    description: "An absolute magnum opus. Master weavers in Varanasi spend upwards of 3 months weaving this saree from pure katan silk and real gold-dipped silver zari threads. Showcases intricate paisley bootalas and a majestic, heavy pallu. Hand-marked by the weaver's personal guild weave mark.",
    sizes: ["Custom Fit", "Standard Saree (5.5m + Blouse)"],
    colors: [
      { name: "Royal Fuchsia Gold", hex: "#D4AF37" },
      { name: "Imperial Crimson", hex: "#9E1B32" },
      { name: "Midnight Emerald", hex: "#064E3B" }
    ],
    isTrending: true,
    isBestSeller: true,
    isNew: true
  },
  {
    id: 'w2',
    name: "Vrindavan Palace Zardozi Lehenga",
    price: 145000,
    rating: 4.9,
    reviewsCount: 22,
    category: 'women',
    image: "https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?auto=format&fit=crop&w=800&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1605001011156-cbf0b0f67a51?auto=format&fit=crop&w=800&q=80",
    description: "Draped in legend. Crafted from heavy raw silk in Jaipur, this bridal lehenga is deeply adorned with authentic zardozi hand-embroidery, dabka work, and delicate gold gota-patti piping. Comes with a matching silk tailored choli blouse and a sheer tissue rose-petal veil dupatta.",
    sizes: ["Custom Atelier Fit", "S", "M", "L"],
    colors: [
      { name: "Sovereign Maroon", hex: "#7E1F27" },
      { name: "Rose Quartz Shimmer", hex: "#E8C5C8" }
    ],
    isTrending: true,
    isBestSeller: true
  },
  {
    id: 'w3',
    name: "Kashmiri Pashmina Gota Anarkali Gown",
    price: 42000,
    rating: 4.8,
    reviewsCount: 18,
    category: 'women',
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80",
    description: "A celebration of Srinagar's heritage textiles. Tailored featuring a 16-kali high-flare gown structure with delicate hand-dyed georgette sleeves and an exquisite Pashmina-motif bodice weave. Comfort-first dual cotton lining guarantees effortless day-to-evening flow.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Peacock Turquoise", hex: "#0E7490" },
      { name: "Atelier Ivory", hex: "#FAFAF9" }
    ],
    isTrending: false,
    isNew: true
  },
  {
    id: 'm1',
    name: "The Jodhpur Heritage Brocade Bandhgala",
    price: 74500,
    rating: 4.9,
    reviewsCount: 41,
    category: 'men',
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=800&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1605001011156-cbf0b0f67a51?auto=format&fit=crop&w=800&q=80",
    description: "Regal posture merged with unparalleled tailoring details. Cut from premium silk-brocade featuring traditional floral motifs, finished with hand-carved heritage Jodhpur gold-washed brass crest buttons. Shoulder structure is clean-cut, paired with crisp slim trousers.",
    sizes: ["38R", "40R", "42R", "44R", "46R"],
    colors: [
      { name: "Gilded Obsidian Noir", hex: "#111827" },
      { name: "Royal Prussian Blue", hex: "#1E3A8A" }
    ],
    isTrending: true,
    isBestSeller: true
  },
  {
    id: 'm2',
    name: "Sovereign Hand-Embroidered Sherwani",
    price: 95000,
    rating: 5.0,
    reviewsCount: 15,
    category: 'men',
    image: "https://images.unsplash.com/photo-1597157639073-69084eaaf1bc?auto=format&fit=crop&w=800&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1605001011156-cbf0b0f67a51?auto=format&fit=crop&w=800&q=80",
    description: "The ultimate wedding collection coat. Tailored in an ivory raw silk silhouette, detailed in fine resham embroidery, seed pearls, and glass bead hand-work around the imperial collar and sleeves. Complemented by a premium pure silk churidar.",
    sizes: ["38R", "40R", "42R", "44R"],
    colors: [
      { name: "Antique Ivory", hex: "#FEF7EE" },
      { name: "Champagne Gold", hex: "#ECE0C9" }
    ],
    isTrending: true,
    isNew: true
  },
  {
    id: 'm3',
    name: "Emerald Silk Bandi & Kurta Assembly",
    price: 24000,
    rating: 4.8,
    reviewsCount: 29,
    category: 'men',
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=800&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80",
    description: "Effortless festive charm. A classic duo featuring an emerald green raw silk Nehru/Bandi jacket paired with a relaxed cotton-silk long kurta-tunic. Tailored with neat fabric-lined buttons and lightweight breathable properties.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Verdant Malachite", hex: "#065F46" },
      { name: "Saffron Marigold", hex: "#D97706" }
    ],
    isTrending: false,
    isBestSeller: false
  },
  {
    id: 'k1',
    name: "Little Prince Silk Angrakha Set",
    price: 12500,
    rating: 4.9,
    reviewsCount: 12,
    category: 'kids',
    image: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=800&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80",
    description: "Designed for tender skins. This delightful crossover Angrakha tunic is made from double-combed bio-washed mulberry silk, laced with soft cotton lining, and tied with silk tassels. Paired with extremely comfortable traditional dhoti trousers.",
    sizes: ["2Y", "4Y", "6Y", "8Y"],
    colors: [
      { name: "Atelier Mustard Gold", hex: "#CA8A04" },
      { name: "Mint Emerald", hex: "#A7F3D0" }
    ],
    isTrending: true,
    isNew: true
  },
  {
    id: 'k2',
    name: "Gauri Gota Patti Floral Lehenga",
    price: 14500,
    rating: 4.8,
    reviewsCount: 16,
    category: 'kids',
    image: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=800&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80",
    description: "Charming luxury for young princesses. Constructed from featherlight silk-organza with delicate ditsy hand-printed floral motifs and authentic Jaipur silver gota-patti lining border. Zero-itch cotton interior lining ensures long-wearing playfulness.",
    sizes: ["2Y", "3Y", "4Y", "6Y", "8Y"],
    colors: [
      { name: "Rose Petal Pink", hex: "#F43F5E" },
      { name: "Bright Saffron", hex: "#F59E0B" }
    ],
    isTrending: true,
    isBestSeller: true
  }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: "Ananya Sen Gupta",
    role: "Bollywood Costume Director, Mumbai",
    comment: "This private Indian atelier is my absolute styling canvas. The Maharaja Banarasi Saree is woven with a heavy authentic hand feel that is virtually non-existent in modern automated mills. Their customization for high-profile film sets is unparalleled.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&h=400&q=80"
  },
  {
    id: '2',
    name: "Thakur Ranveer Dev",
    role: "Royal Heritage Collector, Jaipur",
    comment: "The Jodhpur Brocade Bandhgala has a structural shoulder line and heavy drape worthy of traditional durbar halls. Their white-glove concierge delivered my wedding ensemble with exquisite brass garment tags and hand-embroidered carrying cases.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&h=400&q=80"
  },
  {
    id: '3',
    name: "Ahana Roy-Chowdhury",
    role: "Elite Wedding Designer, New Delhi",
    comment: "Getting couture tailored for children that integrates zero-allergen, breathable premium silk linings with intricate silver Jodhpur gota borders is an outstanding victory. The Gauri lehenga set is beautiful and remarkably robust.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&h=400&q=80"
  }
];

export const whyChooseUs: WhyChooseUsItem[] = [
  {
    id: '1',
    title: "Heritage Handloom Silks",
    description: "We source our pure organic silks, hand-spun brocades, and pashmina directly from certified master weaver guilds in Varanasi, Jaipur, and Kashmir.",
    icon: "Crown"
  },
  {
    id: '2',
    title: "Atelier Custom Customizations",
    description: "Our high-fashion, in-house master artisans and tailors handle bespoke measurements, neck design adjustments, and hem changes perfectly.",
    icon: "Sparkles"
  },
  {
    id: '3',
    title: "Highly Secured Premium Experience",
    description: "Every credit and VIP bank transaction is safely locked behind high integrity military-grade firewalls, backed by our concierge line.",
    icon: "ShieldCheck"
  },
  {
    id: '4',
    title: "Insured Pan-India & Global Escort",
    description: "Your bridal attire and sherwanis are escorted in specialized premium climate-controlled garment containers via elite express channels directly to your city.",
    icon: "Truck"
  }
];

export const galleryPhotos = [
  {
    id: 'g1',
    url: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80",
    title: "Heritage Varanasi Weaving Loom",
    tag: "Legacy Weft"
  },
  {
    id: 'g2',
    url: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80",
    title: "Signature Royal Sandalwood Scent Pairing",
    tag: "Aroma Pairing"
  },
  {
    id: 'g3',
    url: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80",
    title: "Traditional Gold Zari Embroidery Work",
    tag: "Craftsmanship"
  },
  {
    id: 'g4',
    url: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80",
    title: "Inspecting organic Raw Silk yarns",
    tag: "Raw Textile"
  },
  {
    id: 'g5',
    url: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80",
    title: "Hand block-printing workshop in Jaipur",
    tag: "Artisanal Studio"
  },
  {
    id: 'g6',
    url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
    title: "Bespoke Jodhpur Bandhgala Fitting Gallery",
    tag: "Showroom"
  }
];
