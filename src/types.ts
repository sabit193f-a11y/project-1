export type ProductSubcategory =
  | 'Oversized Tees'
  | 'Essential Tees'
  | 'Graphic Tees'
  | 'Casual Shirts'
  | 'Overshirts';

export type ApparelCategory =
  | 'T-Shirts'
  | 'Shirts'
  | 'Polo Shirts'
  | 'Hoodies & Sweatshirts'
  | 'Jackets'
  | 'Pants & Trousers';

export type MerchandisingCategory =
  | "Men's Collection"
  | 'New Arrivals'
  | 'Best Sellers'
  | 'Sale / Discount';

export type ProductCategory =
  | ApparelCategory
  | MerchandisingCategory
  | ProductSubcategory;

export type FilterCategory = 'All' | ProductCategory;

export type PriceRangeFilter = 'all' | 'under-1500' | '1500-2500' | 'over-2500';

export type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc';

export type VisualVariant = 'photo' | 'graphic-tee' | 'studio-overshirt' | 'studio-polo';

export type PreviewSide = 'front' | 'back';

export interface ProductColor {
  name: string;
  hex: string;
  image?: string;
  backImage?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  subcategory?: ProductSubcategory;
  tags: ProductCategory[];
  price: number;
  originalPrice?: number;
  description: string;
  fabric: string;
  fit: string;
  sizes: string[];
  requiresSize: boolean;
  colors: ProductColor[];
  image: string;
  backImage?: string;
  gallery: string[];
  imagePosition?: string;
  visualVariant?: VisualVariant;
  featured: boolean;
  isNewArrival?: boolean;
  createdAtOrder: number;
}

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  image: string;
  visualVariant?: VisualVariant;
  size: string;
  color: string;
  quantity: number;
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  total: number;
}

export interface CheckoutFormState {
  customerName: string;
  phoneNumber: string;
  deliveryAddress: string;
  district: string;
  orderNotes: string;
}

export interface CheckoutValidationErrors {
  customerName?: string;
  phoneNumber?: string;
  deliveryAddress?: string;
  district?: string;
}

export type AppPage =
  | 'home'
  | 'shop'
  | 'collections'
  | 'product'
  | 'wishlist'
  | 'about'
  | 'contact'
  | 'checkout';

export type ThemeMode = 'light' | 'dark';
