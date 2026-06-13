export interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  reviewsCount: number;
  category: 'men' | 'women' | 'kids';
  image: string;
  secondaryImage?: string;
  description: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
  isTrending: boolean;
  isBestSeller?: boolean;
  isNew?: boolean;
}

export interface Collection {
  id: string;
  slug: 'men' | 'women' | 'kids';
  name: string;
  description: string;
  image: string;
  count: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  comment: string;
  rating: number;
  image: string;
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: { name: string; hex: string };
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
