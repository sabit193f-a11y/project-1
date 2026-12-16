import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from '../data/products';
import { AppPage, CartItem, CartTotals, FilterCategory, Product } from '../types';
import {
  addToCartState,
  calculateCartTotals,
  removeCartItem,
  updateCartItemQuantity,
} from '../utils/storeLogic';

const CART_STORAGE_KEY = 'twins_fashion_cart_v1';
const WISHLIST_STORAGE_KEY = 'twins_fashion_wishlist_v1';

interface NavigateOptions {
  productSlug?: string;
  category?: FilterCategory;
  searchQuery?: string;
}

interface StoreContextValue {
  page: AppPage;
  productSlug: string | null;
  shopCategory: FilterCategory;
  shopSearch: string;
  setShopCategory: (cat: FilterCategory) => void;
  setShopSearch: (query: string) => void;
  navigateTo: (targetPage: AppPage, options?: NavigateOptions) => void;

  cart: CartItem[];
  cartTotals: CartTotals;
  addToCart: (product: Product, size: string, color: string, quantity?: number) => { ok: boolean; error?: string };
  updateQuantity: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;

  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;

  quickViewProduct: Product | null;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;

  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;

  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;

  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;

  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function parsePath(pathname: string): { page: AppPage; productSlug: string | null } {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/' || clean === '') return { page: 'home', productSlug: null };
  if (clean === '/shop') return { page: 'shop', productSlug: null };
  if (clean === '/collections') return { page: 'collections', productSlug: null };
  if (clean === '/about') return { page: 'about', productSlug: null };
  if (clean === '/contact') return { page: 'contact', productSlug: null };
  if (clean === '/checkout') return { page: 'checkout', productSlug: null };
  if (clean.startsWith('/product/')) {
    const slug = clean.slice('/product/'.length);
    const exists = PRODUCTS.some((p) => p.slug === slug);
    if (exists) return { page: 'product', productSlug: slug };
  }
  return { page: 'home', productSlug: null };
}

function buildPath(page: AppPage, productSlug?: string | null): string {
  switch (page) {
    case 'shop':
      return '/shop';
    case 'collections':
      return '/collections';
    case 'about':
      return '/about';
    case 'contact':
      return '/contact';
    case 'checkout':
      return '/checkout';
    case 'product':
      return productSlug ? `/product/${productSlug}` : '/shop';
    case 'home':
    default:
      return '/';
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const initialRoute = useMemo(() => parsePath(window.location.pathname), []);
  const [page, setPage] = useState<AppPage>(initialRoute.page);
  const [productSlug, setProductSlug] = useState<string | null>(initialRoute.productSlug);
  const [shopCategory, setShopCategory] = useState<FilterCategory>('All');
  const [shopSearch, setShopSearch] = useState<string>('');

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage write errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage write errors
    }
  }, [wishlist]);

  useEffect(() => {
    const handlePopState = () => {
      const parsed = parsePath(window.location.pathname);
      setPage(parsed.page);
      setProductSlug(parsed.productSlug);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const navigateTo = useCallback(
    (targetPage: AppPage, options?: NavigateOptions) => {
      if (options?.category !== undefined) {
        setShopCategory(options.category);
      } else if (targetPage === 'shop' && page !== 'shop' && options?.searchQuery === undefined) {
        // Preserve category only if explicitly passed
      }

      if (options?.searchQuery !== undefined) {
        setShopSearch(options.searchQuery);
      }

      const nextSlug = options?.productSlug ?? null;
      setPage(targetPage);
      setProductSlug(nextSlug);
      setIsMobileMenuOpen(false);
      setIsSearchOpen(false);
      setIsCartOpen(false);
      setQuickViewProduct(null);

      const nextPath = buildPath(targetPage, nextSlug);
      if (window.location.pathname !== nextPath) {
        window.history.pushState({}, '', nextPath);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [page]
  );

  const addToCart = useCallback(
    (product: Product, size: string, color: string, quantity = 1) => {
      const result = addToCartState(cart, { product, size, color, quantity });
      if (result.error) {
        return { ok: false, error: result.error };
      }
      setCart(result.items);
      showToast(`${product.name} (${size}) added to bag`);
      return { ok: true };
    },
    [cart, showToast]
  );

  const updateQuantity = useCallback((key: string, delta: number) => {
    setCart((prev) => updateCartItemQuantity(prev, key, delta));
  }, []);

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => removeCartItem(prev, key));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
        showToast(exists ? 'Removed from saved items' : 'Saved to wishlist');
        return next;
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const cartTotals = useMemo(() => calculateCartTotals(cart), [cart]);

  const value: StoreContextValue = {
    page,
    productSlug,
    shopCategory,
    shopSearch,
    setShopCategory,
    setShopSearch,
    navigateTo,
    cart,
    cartTotals,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    wishlist,
    toggleWishlist,
    isWishlisted,
    quickViewProduct,
    openQuickView: (p) => setQuickViewProduct(p),
    closeQuickView: () => setQuickViewProduct(null),
    isCartOpen,
    setIsCartOpen,
    isSearchOpen,
    setIsSearchOpen,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    toastMessage,
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
