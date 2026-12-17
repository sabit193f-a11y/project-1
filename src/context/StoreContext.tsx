import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { PRODUCTS } from '../data/products';
import {
  AppPage,
  CartItem,
  CartTotals,
  FilterCategory,
  PriceRangeFilter,
  Product,
  SortOption,
  ThemeMode,
} from '../types';
import {
  addToCartState,
  buildShopQueryString,
  calculateCartTotals,
  parseShopQueryParams,
  removeCartItem,
  ShopQueryState,
  updateCartItemQuantity,
} from '../utils/storeLogic';
import { useSmoothScroll } from '../hooks/useSmoothScroll';

const CART_STORAGE_KEY = 'twins_fashion_cart_v1';
const WISHLIST_STORAGE_KEY = 'twins_fashion_wishlist_v1';
const THEME_STORAGE_KEY = 'twins_fashion_theme_v1';

const PAGE_EXIT_MS = 150;
const PAGE_ENTER_MS = 270;

export type NavigationDirection = 'forward' | 'back';
export type TransitionPhase = 'idle' | 'exiting' | 'entering';

interface NavigateOptions {
  productSlug?: string;
  category?: FilterCategory;
  searchQuery?: string;
  priceRange?: PriceRangeFilter;
  sortBy?: SortOption;
  direction?: NavigationDirection;
}

interface ShopFilterUpdate {
  category?: FilterCategory;
  searchQuery?: string;
  priceRange?: PriceRangeFilter;
  sortBy?: SortOption;
  replaceHistory?: boolean;
}

interface StoreContextValue {
  page: AppPage;
  productSlug: string | null;
  routeKey: string;
  transitionPhase: TransitionPhase;
  transitionDirection: NavigationDirection;
  shopCategory: FilterCategory;
  shopSearch: string;
  shopPriceRange: PriceRangeFilter;
  shopSortBy: SortOption;
  setShopCategory: (cat: FilterCategory) => void;
  setShopSearch: (query: string) => void;
  setShopPriceRange: (range: PriceRangeFilter) => void;
  setShopSortBy: (sort: SortOption) => void;
  updateShopFilters: (update: ShopFilterUpdate) => void;
  resetShopFilters: () => void;
  navigateTo: (targetPage: AppPage, options?: NavigateOptions) => void;

  cart: CartItem[];
  cartTotals: CartTotals;
  addToCart: (product: Product, size: string, color: string, quantity?: number) => { ok: boolean; error?: string };
  updateQuantity: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;

  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  clearWishlist: () => void;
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

  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;

  lockBodyScroll: () => () => void;
  scrollByOffset: (deltaY: number) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function parsePath(pathname: string): { page: AppPage; productSlug: string | null } {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/' || clean === '') return { page: 'home', productSlug: null };
  if (clean === '/shop') return { page: 'shop', productSlug: null };
  if (clean === '/collections') return { page: 'collections', productSlug: null };
  if (clean === '/wishlist') return { page: 'wishlist', productSlug: null };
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
    case 'wishlist':
      return '/wishlist';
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

function sanitizeStoredCart(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (item): item is CartItem =>
      Boolean(item) &&
      typeof item === 'object' &&
      typeof (item as CartItem).key === 'string' &&
      typeof (item as CartItem).productId === 'string' &&
      typeof (item as CartItem).name === 'string' &&
      typeof (item as CartItem).price === 'number' &&
      Number.isFinite((item as CartItem).price) &&
      typeof (item as CartItem).quantity === 'number' &&
      (item as CartItem).quantity > 0
  );
}

function sanitizeStoredWishlist(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const validIds = new Set(PRODUCTS.map((p) => p.id));
  return raw.filter((id): id is string => typeof id === 'string' && validIds.has(id));
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const initialRoute = useMemo(() => parsePath(window.location.pathname), []);
  const initialShopState = useMemo(
    () =>
      initialRoute.page === 'shop'
        ? parseShopQueryParams(window.location.search)
        : {
            category: 'All' as FilterCategory,
            searchQuery: '',
            priceRange: 'all' as PriceRangeFilter,
            sortBy: 'featured' as SortOption,
          },
    [initialRoute.page]
  );

  const [page, setPage] = useState<AppPage>(initialRoute.page);
  const [productSlug, setProductSlug] = useState<string | null>(initialRoute.productSlug);
  const [transitionPhase, setTransitionPhase] = useState<TransitionPhase>('idle');
  const [transitionDirection, setTransitionDirection] = useState<NavigationDirection>('forward');
  const [shopCategory, setShopCategoryState] = useState<FilterCategory>(initialShopState.category);
  const [shopSearch, setShopSearchState] = useState<string>(initialShopState.searchQuery);
  const [shopPriceRange, setShopPriceRangeState] = useState<PriceRangeFilter>(initialShopState.priceRange);
  const [shopSortBy, setShopSortByState] = useState<SortOption>(initialShopState.sortBy);

  const navIndexRef = useRef<number>(
    typeof window.history.state?.navIndex === 'number' ? window.history.state.navIndex : 0
  );
  const currentRouteRef = useRef<{ page: AppPage; productSlug: string | null }>({
    page: initialRoute.page,
    productSlug: initialRoute.productSlug,
  });
  const exitTimerRef = useRef<number | null>(null);
  const enterTimerRef = useRef<number | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) return sanitizeStoredCart(JSON.parse(saved));
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (saved) return sanitizeStoredWishlist(JSON.parse(saved));
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [externalScrollLocks, setExternalScrollLocks] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const lockBodyScroll = useCallback(() => {
    setExternalScrollLocks((count) => count + 1);
    return () => {
      setExternalScrollLocks((count) => Math.max(0, count - 1));
    };
  }, []);

  const isScrollPaused =
    isCartOpen ||
    isSearchOpen ||
    isMobileMenuOpen ||
    Boolean(quickViewProduct) ||
    externalScrollLocks > 0;

  const { scrollToTop, scrollByOffset } = useSmoothScroll({
    paused: isScrollPaused,
    resizeKey: `${page}:${productSlug ?? ''}:${shopCategory}:${shopPriceRange}:${shopSortBy}:${shopSearch}`,
  });
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // Ignore storage read errors
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage write errors
    }
  }, [theme]);

  const setTheme = useCallback((nextTheme: ThemeMode) => {
    setThemeState(nextTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  useEffect(() => {
    const currentUrl = `${window.location.pathname}${window.location.search}`;
    if (typeof window.history.state?.navIndex !== 'number') {
      window.history.replaceState(
        { ...(window.history.state || {}), navIndex: navIndexRef.current },
        '',
        currentUrl
      );
    }
    return () => {
      if (exitTimerRef.current !== null) window.clearTimeout(exitTimerRef.current);
      if (enterTimerRef.current !== null) window.clearTimeout(enterTimerRef.current);
    };
  }, []);

  useEffect(() => {
    currentRouteRef.current = { page, productSlug };
  }, [page, productSlug]);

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
    const product = productSlug ? PRODUCTS.find((p) => p.slug === productSlug) : null;
    const titles: Record<AppPage, string> = {
      home: 'TWINS FASHION — Premium Streetwear & Modern Clothing',
      shop: `${shopCategory === 'All' ? 'Shop All' : shopCategory} — TWINS FASHION`,
      collections: 'Collections — TWINS FASHION',
      product: product ? `${product.name} — TWINS FASHION` : 'Product — TWINS FASHION',
      wishlist: 'Wishlist — TWINS FASHION',
      about: 'About Us — TWINS FASHION',
      contact: 'Contact Us — TWINS FASHION',
      checkout: 'Checkout — TWINS FASHION',
    };
    document.title = titles[page];
  }, [page, productSlug, shopCategory]);

  const clearTransitionTimers = useCallback(() => {
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
    if (enterTimerRef.current !== null) {
      window.clearTimeout(enterTimerRef.current);
      enterTimerRef.current = null;
    }
  }, []);

  const applyShopState = useCallback((nextShopState?: Partial<ShopQueryState>) => {
    if (!nextShopState) return;
    if (nextShopState.category !== undefined) setShopCategoryState(nextShopState.category);
    if (nextShopState.searchQuery !== undefined) setShopSearchState(nextShopState.searchQuery);
    if (nextShopState.priceRange !== undefined) setShopPriceRangeState(nextShopState.priceRange);
    if (nextShopState.sortBy !== undefined) setShopSortByState(nextShopState.sortBy);
  }, []);

  const runPageTransition = useCallback(
    (
      targetPage: AppPage,
      targetSlug: string | null,
      direction: NavigationDirection,
      nextShopState?: Partial<ShopQueryState>
    ) => {
      clearTransitionTimers();

      if (prefersReducedMotion()) {
        if (targetPage === 'shop') {
          applyShopState(nextShopState);
        }
        setPage(targetPage);
        setProductSlug(targetSlug);
        currentRouteRef.current = { page: targetPage, productSlug: targetSlug };
        setTransitionPhase('idle');
        scrollToTop(true);
        return;
      }

      setTransitionDirection(direction);
      setTransitionPhase('exiting');

      exitTimerRef.current = window.setTimeout(() => {
        exitTimerRef.current = null;
        if (targetPage === 'shop') {
          applyShopState(nextShopState);
        }
        setPage(targetPage);
        setProductSlug(targetSlug);
        currentRouteRef.current = { page: targetPage, productSlug: targetSlug };
        scrollToTop(true);
        setTransitionPhase('entering');

        enterTimerRef.current = window.setTimeout(() => {
          enterTimerRef.current = null;
          setTransitionPhase('idle');
        }, PAGE_ENTER_MS);
      }, PAGE_EXIT_MS);
    },
    [applyShopState, clearTransitionTimers, scrollToTop]
  );

  useEffect(() => {
    const handlePopState = (e: PopStateEvent) => {
      const targetIndex = typeof e.state?.navIndex === 'number' ? e.state.navIndex : 0;
      const direction: NavigationDirection = targetIndex < navIndexRef.current ? 'back' : 'forward';
      navIndexRef.current = targetIndex;

      const parsed = parsePath(window.location.pathname);
      const shopQuery =
        parsed.page === 'shop' ? parseShopQueryParams(window.location.search) : undefined;

      setIsMobileMenuOpen(false);
      setIsSearchOpen(false);
      setIsCartOpen(false);
      setQuickViewProduct(null);

      const isSameRoute =
        parsed.page === currentRouteRef.current.page &&
        parsed.productSlug === currentRouteRef.current.productSlug;

      if (isSameRoute) {
        if (parsed.page === 'shop' && shopQuery) {
          applyShopState(shopQuery);
        }
        return;
      }

      runPageTransition(parsed.page, parsed.productSlug, direction, shopQuery);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [applyShopState, runPageTransition]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const syncShopUrl = useCallback(
    (
      nextState: {
        category: FilterCategory;
        searchQuery: string;
        priceRange: PriceRangeFilter;
        sortBy: SortOption;
      },
      replaceHistory = false
    ) => {
      const query = buildShopQueryString(nextState);
      const targetUrl = `/shop${query}`;
      const currentUrl = `${window.location.pathname}${window.location.search}`;
      if (currentUrl !== targetUrl) {
        if (replaceHistory) {
          window.history.replaceState(
            { ...(window.history.state || {}), navIndex: navIndexRef.current },
            '',
            targetUrl
          );
        } else {
          navIndexRef.current += 1;
          window.history.pushState({ navIndex: navIndexRef.current }, '', targetUrl);
        }
      }
    },
    []
  );

  const updateShopFilters = useCallback(
    (update: ShopFilterUpdate) => {
      const nextState = {
        category: update.category !== undefined ? update.category : shopCategory,
        searchQuery: update.searchQuery !== undefined ? update.searchQuery : shopSearch,
        priceRange: update.priceRange !== undefined ? update.priceRange : shopPriceRange,
        sortBy: update.sortBy !== undefined ? update.sortBy : shopSortBy,
      };
      setShopCategoryState(nextState.category);
      setShopSearchState(nextState.searchQuery);
      setShopPriceRangeState(nextState.priceRange);
      setShopSortByState(nextState.sortBy);

      if (page === 'shop') {
        syncShopUrl(nextState, Boolean(update.replaceHistory));
      }
    },
    [page, shopCategory, shopPriceRange, shopSearch, shopSortBy, syncShopUrl]
  );

  const setShopCategory = useCallback(
    (category: FilterCategory) => updateShopFilters({ category }),
    [updateShopFilters]
  );

  const setShopSearch = useCallback(
    (searchQuery: string) => updateShopFilters({ searchQuery, replaceHistory: true }),
    [updateShopFilters]
  );

  const setShopPriceRange = useCallback(
    (priceRange: PriceRangeFilter) => updateShopFilters({ priceRange }),
    [updateShopFilters]
  );

  const setShopSortBy = useCallback(
    (sortBy: SortOption) => updateShopFilters({ sortBy }),
    [updateShopFilters]
  );

  const resetShopFilters = useCallback(() => {
    updateShopFilters({
      category: 'All',
      searchQuery: '',
      priceRange: 'all',
      sortBy: 'featured',
    });
  }, [updateShopFilters]);

  const navigateTo = useCallback(
    (targetPage: AppPage, options?: NavigateOptions) => {
      const nextSlug = options?.productSlug ?? null;
      const direction: NavigationDirection = options?.direction ?? 'forward';
      const preserveExistingFilters =
        direction === 'back' && options?.category !== 'All';
      const nextShopState: ShopQueryState = {
        category:
          options?.category !== undefined
            ? options.category
            : preserveExistingFilters
              ? shopCategory
              : 'All',
        searchQuery:
          options?.searchQuery !== undefined
            ? options.searchQuery
            : preserveExistingFilters
              ? shopSearch
              : '',
        priceRange:
          options?.priceRange !== undefined
            ? options.priceRange
            : preserveExistingFilters
              ? shopPriceRange
              : 'all',
        sortBy:
          options?.sortBy !== undefined
            ? options.sortBy
            : preserveExistingFilters
              ? shopSortBy
              : 'featured',
      };

      setIsMobileMenuOpen(false);
      setIsSearchOpen(false);
      setIsCartOpen(false);
      setQuickViewProduct(null);

      const basePath = buildPath(targetPage, nextSlug);
      const query = targetPage === 'shop' ? buildShopQueryString(nextShopState) : '';
      const nextUrl = `${basePath}${query}`;
      const currentUrl = `${window.location.pathname}${window.location.search}`;
      if (currentUrl !== nextUrl) {
        navIndexRef.current += 1;
        window.history.pushState({ navIndex: navIndexRef.current }, '', nextUrl);
      }

      const isSameRoute =
        targetPage === currentRouteRef.current.page &&
        nextSlug === currentRouteRef.current.productSlug;

      if (isSameRoute) {
        if (targetPage === 'shop') {
          applyShopState(nextShopState);
        }
        scrollToTop(false);
        return;
      }

      runPageTransition(
        targetPage,
        nextSlug,
        direction,
        targetPage === 'shop' ? nextShopState : undefined
      );
    },
    [applyShopState, runPageTransition, scrollToTop, shopCategory, shopPriceRange, shopSearch, shopSortBy]
  );

  const addToCart = useCallback(
    (product: Product, size: string, color: string, quantity = 1) => {
      const result = addToCartState(cart, { product, size, color, quantity });
      if (result.error) {
        return { ok: false, error: result.error };
      }
      setCart(result.items);
      const displaySize = size || 'One Size';
      showToast(`${product.name} (${displaySize}) added to bag`);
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
      const exists = wishlist.includes(productId);
      setWishlist((prev) =>
        prev.includes(productId)
          ? prev.filter((id) => id !== productId)
          : [...prev, productId]
      );
      showToast(exists ? 'Removed from wishlist' : 'Saved to wishlist');
    },
    [wishlist, showToast]
  );

  const removeFromWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => prev.filter((id) => id !== productId));
      showToast('Removed from wishlist');
    },
    [showToast]
  );

  const clearWishlist = useCallback(() => {
    setWishlist([]);
    showToast('Wishlist cleared');
  }, [showToast]);

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const cartTotals = useMemo(() => calculateCartTotals(cart), [cart]);
  const routeKey = `${page}:${productSlug ?? ''}`;

  const value: StoreContextValue = {
    page,
    productSlug,
    routeKey,
    transitionPhase,
    transitionDirection,
    shopCategory,
    shopSearch,
    shopPriceRange,
    shopSortBy,
    setShopCategory,
    setShopSearch,
    setShopPriceRange,
    setShopSortBy,
    updateShopFilters,
    resetShopFilters,
    navigateTo,
    cart,
    cartTotals,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    wishlist,
    toggleWishlist,
    removeFromWishlist,
    clearWishlist,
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
    theme,
    setTheme,
    toggleTheme,
    lockBodyScroll,
    scrollByOffset,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
