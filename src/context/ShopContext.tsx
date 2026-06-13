import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem } from '../types';
import { products as initialProducts } from '../data';

interface ShopContextType {
  cart: CartItem[];
  addToCart: (product: Product, quantity: number, size: string, color: { name: string; hex: string }) => void;
  removeFromCart: (productId: string, size: string, colorHex: string) => void;
  updateQuantity: (productId: string, size: string, colorHex: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: 'all' | 'men' | 'women' | 'kids';
  setSelectedCategory: (cat: 'all' | 'men' | 'women' | 'kids') => void;
  selectedProductForModal: Product | null;
  setSelectedProductForModal: (product: Product | null) => void;
  triggerScrollToSection: (sectionId: string) => void;
  products: Product[];
  addProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  isAdminOpen: boolean;
  setIsAdminOpen: (open: boolean) => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [deletedProductIds, setDeletedProductIds] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    const local = localStorage.getItem('luxury_deleted_product_ids');
    return local ? JSON.parse(local) : [];
  });

  const [products, setProducts] = useState<Product[]>(() => {
    if (typeof window === 'undefined') return initialProducts;

    const savedDeleted = localStorage.getItem('luxury_deleted_product_ids');
    const deletedIds: string[] = savedDeleted ? JSON.parse(savedDeleted) : [];

    const v4Data = localStorage.getItem('luxury_products_v4_royal');
    if (v4Data) {
      try {
        const parsed = JSON.parse(v4Data) as Product[];
        const customProducts = parsed.filter(p => p.id && p.id.startsWith('custom-'));
        const merged = [...customProducts, ...initialProducts];
        return merged.filter(p => !deletedIds.includes(p.id));
      } catch (err) {
        return initialProducts.filter(p => !deletedIds.includes(p.id));
      }
    }

    // Auto-migrate standard products to latest high-resolution image assets while keeping custom designs
    const v3Data = localStorage.getItem('luxury_products_v3');
    if (v3Data) {
      try {
        const parsedOld = JSON.parse(v3Data) as Product[];
        const customProducts = parsedOld.filter(p => p.id && p.id.startsWith('custom-'));
        const merged = [...customProducts, ...initialProducts];
        localStorage.setItem('luxury_products_v4_royal', JSON.stringify(merged));
        return merged.filter(p => !deletedIds.includes(p.id));
      } catch (err) {
        return initialProducts.filter(p => !deletedIds.includes(p.id));
      }
    }

    return initialProducts.filter(p => !deletedIds.includes(p.id));
  });
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  const [cart, setCart] = useState<CartItem[]>(() => {
    const localData = typeof window !== 'undefined' ? localStorage.getItem('luxury_cart') : null;
    return localData ? JSON.parse(localData) : [];
  });
  
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('luxury_theme');
      return savedTheme === 'dark';
    }
    return false;
  });
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'men' | 'women' | 'kids'>('all');
  const [selectedProductForModal, setSelectedProductForModal] = useState<Product | null>(null);

  useEffect(() => {
    localStorage.setItem('luxury_products_v4_royal', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('luxury_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('luxury_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('luxury_theme', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(prev => !prev);

  const addProduct = (newProduct: Product) => {
    setProducts(prev => [newProduct, ...prev]);
  };

  const deleteProduct = (productId: string) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
    setDeletedProductIds(prev => {
      const next = [...prev, productId];
      localStorage.setItem('luxury_deleted_product_ids', JSON.stringify(next));
      return next;
    });
  };

  const addToCart = (
    product: Product,
    quantity: number,
    size: string,
    color: { name: string; hex: string }
  ) => {
    setCart(prevCart => {
      const existingIndex = prevCart.findIndex(
        item =>
          item.product.id === product.id &&
          item.selectedSize === size &&
          item.selectedColor.hex === color.hex
      );

      if (existingIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingIndex].quantity += quantity;
        return newCart;
      }

      return [...prevCart, { product, quantity, selectedSize: size, selectedColor: color }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string, size: string, colorHex: string) => {
    setCart(prevCart =>
      prevCart.filter(
        item =>
          !(
            item.product.id === productId &&
            item.selectedSize === size &&
            item.selectedColor.hex === colorHex
          )
      )
    );
  };

  const updateQuantity = (
    productId: string,
    size: string,
    colorHex: string,
    quantity: number
  ) => {
    if (quantity <= 0) {
      removeFromCart(productId, size, colorHex);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.product.id === productId &&
        item.selectedSize === size &&
        item.selectedColor.hex === colorHex
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const triggerScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const offset = 80; // height of sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <ShopContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        isDarkMode,
        toggleDarkMode,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        selectedProductForModal,
        setSelectedProductForModal,
        triggerScrollToSection,
        products,
        addProduct,
        deleteProduct,
        isAdminOpen,
        setIsAdminOpen
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
