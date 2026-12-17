import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Search, SlidersHorizontal, X } from 'lucide-react';
import {
  APPAREL_CATEGORIES,
  CURATED_CATEGORIES,
  getParentCategoryForSubcategory,
  QUICK_FILTER_CATEGORIES,
} from '../data/categories';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { useAnimatedVisibility } from '../hooks/useAnimatedVisibility';
import { SortOption } from '../types';
import { filterAndSortProducts, getCategoryProductCount } from '../utils/storeLogic';
import { ProductCard } from '../components/ProductCard';

const PRICE_RANGES: { id: 'all' | 'under-1500' | '1500-2500' | 'over-2500'; label: string }[] = [
  { id: 'all', label: 'All Prices' },
  { id: 'under-1500', label: 'Under ৳1,500' },
  { id: '1500-2500', label: '৳1,500 – ৳2,500' },
  { id: 'over-2500', label: 'Over ৳2,500' },
];

const SORT_OPTIONS: { id: SortOption; label: string }[] = [
  { id: 'featured', label: 'Featured' },
  { id: 'newest', label: 'Newest Arrivals' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
];

export function ShopPage() {
  const {
    shopCategory,
    setShopCategory,
    shopSearch,
    setShopSearch,
    shopPriceRange,
    setShopPriceRange,
    shopSortBy,
    setShopSortBy,
    resetShopFilters,
    lockBodyScroll,
  } = useStore();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const { shouldRender: showMobileFilter, isClosing: isMobileFilterClosing } =
    useAnimatedVisibility(mobileFilterOpen, 220);

  useEffect(() => {
    if (!showMobileFilter) return;
    return lockBodyScroll();
  }, [showMobileFilter, lockBodyScroll]);

  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);
  const { shouldRender: showSortMenu, isClosing: isSortMenuClosing } =
    useAnimatedVisibility(sortDropdownOpen, 150);
  const sortDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sortDropdownOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (sortDropdownRef.current && !sortDropdownRef.current.contains(e.target as Node)) {
        setSortDropdownOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSortDropdownOpen(false);
      }
    };
    window.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [sortDropdownOpen]);

  useEffect(() => {
    if (!mobileFilterOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileFilterOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileFilterOpen]);

  const activeSortLabel =
    SORT_OPTIONS.find((opt) => opt.id === shopSortBy)?.label || 'Featured';

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(PRODUCTS, {
        category: shopCategory,
        searchQuery: shopSearch,
        priceRange: shopPriceRange,
        sortBy: shopSortBy,
      }),
    [shopCategory, shopSearch, shopPriceRange, shopSortBy]
  );

  const hasActiveFilters =
    shopCategory !== 'All' ||
    shopSearch.trim() !== '' ||
    shopPriceRange !== 'all' ||
    shopSortBy !== 'featured';

  const resetFilters = () => {
    resetShopFilters();
    setMobileFilterOpen(false);
  };

  const renderFilterControls = (inDrawer = false) => (
    <div className="space-y-8">
      {/* Search inside Shop */}
      <div>
        <label
          htmlFor={inDrawer ? 'mobile-shop-search' : 'desktop-shop-search'}
          className="block font-display text-xs font-bold tracking-[0.18em] uppercase text-theme-text mb-3"
        >
          Search Pieces
        </label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-theme-muted" />
          <input
            id={inDrawer ? 'mobile-shop-search' : 'desktop-shop-search'}
            type="search"
            value={shopSearch}
            onChange={(e) => setShopSearch(e.target.value)}
            placeholder="Search name or fabric..."
            className="w-full h-11 sm:h-10 pl-9 pr-3 bg-theme-surface border border-theme-border-strong text-base sm:text-sm text-theme-text placeholder:text-theme-muted focus:border-theme-text focus:outline-none transition-colors duration-300"
          />
        </div>
      </div>

      {/* Curated Collections & Highlights */}
      <div>
        <h3 className="font-display text-xs font-bold tracking-[0.18em] uppercase text-theme-text mb-3">
          Collections & Highlights
        </h3>
        <div className="flex flex-col gap-1.5">
          {CURATED_CATEGORIES.map((node) => {
            const active = shopCategory === node.category;
            const count = getCategoryProductCount(PRODUCTS, node.category);
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setShopCategory(node.category)}
                aria-pressed={active}
                className={`w-full flex items-center justify-between text-left px-3 py-2.5 sm:py-2 min-h-[44px] sm:min-h-0 text-sm transition-colors duration-300 border ${
                  active
                    ? 'bg-theme-accent text-theme-accent-fg border-theme-accent font-medium'
                    : 'bg-theme-surface text-theme-text border-theme-border hover:border-theme-text'
                }`}
              >
                <span>{node.label}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    active ? 'text-theme-accent-fg/80' : 'text-theme-muted'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Apparel Categories & Subcategories */}
      <div>
        <h3 className="font-display text-xs font-bold tracking-[0.18em] uppercase text-theme-text mb-3">
          Apparel Categories
        </h3>
        <div className="flex flex-col gap-1.5">
          {APPAREL_CATEGORIES.map((node) => {
            const active = shopCategory === node.category;
            const count = getCategoryProductCount(PRODUCTS, node.category);
            return (
              <div key={node.id} className="space-y-1">
                <button
                  type="button"
                  onClick={() => setShopCategory(node.category)}
                  aria-pressed={active}
                  className={`w-full flex items-center justify-between text-left px-3 py-2.5 sm:py-2 min-h-[44px] sm:min-h-0 text-sm transition-colors duration-300 border ${
                    active
                      ? 'bg-theme-accent text-theme-accent-fg border-theme-accent font-medium'
                      : 'bg-theme-surface text-theme-text border-theme-border hover:border-theme-text'
                  }`}
                >
                  <span>{node.label}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      active ? 'text-theme-accent-fg/80' : 'text-theme-muted'
                    }`}
                  >
                    {count}
                  </span>
                </button>

                {node.subcategories && node.subcategories.length > 0 && (
                  <div className="pl-3 ml-2 border-l border-theme-border flex flex-col gap-1 py-0.5">
                    {node.subcategories.map((sub) => {
                      const subActive = shopCategory === sub.category;
                      const subCount = getCategoryProductCount(PRODUCTS, sub.category);
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => setShopCategory(sub.category)}
                          aria-pressed={subActive}
                          className={`w-full flex items-center justify-between text-left px-2.5 py-2 sm:py-1.5 min-h-[40px] sm:min-h-0 text-xs transition-colors duration-300 border ${
                            subActive
                              ? 'bg-theme-accent text-theme-accent-fg border-theme-accent font-medium'
                              : 'bg-theme-surface-alt/40 text-theme-text-secondary border-theme-border hover:border-theme-text hover:text-theme-text'
                          }`}
                        >
                          <span>{sub.label}</span>
                          <span
                            className={`font-mono text-[10.5px] tabular-nums ${
                              subActive ? 'text-theme-accent-fg/80' : 'text-theme-muted'
                            }`}
                          >
                            {subCount}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Price Filters */}
      <div>
        <h3 className="font-display text-xs font-bold tracking-[0.18em] uppercase text-theme-text mb-3">
          Price Range (BDT)
        </h3>
        <div className="flex flex-col gap-1.5">
          {PRICE_RANGES.map((range) => {
            const active = shopPriceRange === range.id;
            return (
              <button
                key={range.id}
                type="button"
                onClick={() => setShopPriceRange(range.id)}
                aria-pressed={active}
                className={`w-full text-left px-3 py-2.5 sm:py-2 min-h-[44px] sm:min-h-0 text-sm transition-colors duration-300 border ${
                  active
                    ? 'bg-theme-accent text-theme-accent-fg border-theme-accent font-medium'
                    : 'bg-theme-surface text-theme-text border-theme-border hover:border-theme-text'
                }`}
              >
                {range.label}
              </button>
            );
          })}
        </div>
      </div>

      {hasActiveFilters && !inDrawer && (
        <button
          type="button"
          onClick={resetFilters}
          className="w-full h-11 sm:h-10 border border-theme-border-strong text-theme-text text-xs font-semibold tracking-[0.16em] uppercase hover:bg-theme-accent hover:text-theme-accent-fg transition-colors duration-300"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="bg-theme-bg text-theme-text min-h-[75vh] transition-colors duration-300">
      {/* Page Banner */}
      <div className="bg-theme-banner text-theme-text border-b border-theme-border transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-4 sm:py-14">
          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.24em] text-theme-muted">
            TWINS FASHION / STOREFRONT
          </p>
          <h1 className="mt-1 sm:mt-2 font-display text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase">
            {shopCategory === 'All' ? 'Shop All Styles' : shopCategory}
          </h1>
          <p className="hidden sm:block mt-2 text-sm text-theme-muted max-w-xl">
            Curated streetwear essentials, heavyweight cotton tees, and tailored everyday layers.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-4 sm:py-12">
        {/* Mobile Quick Category Strip */}
        <div className="lg:hidden mb-3 sm:mb-4 border-b border-theme-border pb-2.5 sm:pb-3 space-y-2">
          <div
            data-lenis-prevent-horizontal
            className="flex items-center gap-2 overflow-x-auto overscroll-x-contain pb-0.5"
            role="group"
            aria-label="Quick category filter"
          >
            {QUICK_FILTER_CATEGORIES.map((cat) => {
              const parent = getParentCategoryForSubcategory(shopCategory);
              const active = shopCategory === cat || parent?.category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setShopCategory(cat)}
                  aria-pressed={shopCategory === cat}
                  className={`h-9 px-3.5 text-[11px] font-medium tracking-[0.12em] uppercase whitespace-nowrap shrink-0 border transition-colors duration-300 ${
                    active
                      ? 'bg-theme-accent text-theme-accent-fg border-theme-accent'
                      : 'bg-theme-surface text-theme-text border-theme-border-strong'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {(() => {
            const activeParent =
              getParentCategoryForSubcategory(shopCategory) ||
              APPAREL_CATEGORIES.find((c) => c.category === shopCategory && c.subcategories?.length);
            if (!activeParent?.subcategories?.length) return null;
            return (
              <div
                data-lenis-prevent-horizontal
                className="flex items-center gap-1.5 overflow-x-auto overscroll-x-contain"
                role="group"
                aria-label={`${activeParent.label} subcategories`}
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-theme-muted shrink-0 pr-1">
                  {activeParent.label}:
                </span>
                {activeParent.subcategories.map((sub) => {
                  const subActive = shopCategory === sub.category;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() =>
                        setShopCategory(subActive ? activeParent.category : sub.category)
                      }
                      aria-pressed={subActive}
                      className={`h-7 px-2.5 text-[10.5px] font-mono uppercase tracking-[0.08em] whitespace-nowrap shrink-0 border transition-colors ${
                        subActive
                          ? 'bg-theme-accent text-theme-accent-fg border-theme-accent font-semibold'
                          : 'bg-theme-surface-alt text-theme-text-secondary border-theme-border'
                      }`}
                    >
                      {sub.label}
                    </button>
                  );
                })}
              </div>
            );
          })()}

          {(shopSearch.trim() !== '' || shopPriceRange !== 'all') && (
            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
              {shopSearch.trim() !== '' && (
                <button
                  type="button"
                  onClick={() => setShopSearch('')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-theme-surface border border-theme-border text-[10.5px] font-mono text-theme-text"
                >
                  <span>&ldquo;{shopSearch.trim()}&rdquo;</span>
                  <X className="h-3 w-3" />
                </button>
              )}
              {shopPriceRange !== 'all' && (
                <button
                  type="button"
                  onClick={() => setShopPriceRange('all')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-theme-surface border border-theme-border text-[10.5px] font-mono text-theme-text"
                >
                  <span>{PRICE_RANGES.find((r) => r.id === shopPriceRange)?.label}</span>
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Top Utility Bar: Result Count + Mobile Filter Trigger + Sort */}
        <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4 pb-3.5 sm:pb-6 mb-4 sm:mb-8 border-b border-theme-border transition-colors duration-300">
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden h-10 px-2.5 sm:px-4 bg-theme-surface border border-theme-border-strong text-theme-text text-[11px] sm:text-xs font-semibold tracking-[0.12em] sm:tracking-[0.14em] uppercase inline-flex items-center gap-1.5 sm:gap-2 hover:border-theme-text transition-colors duration-300"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              Filters
            </button>
            <p className="text-xs sm:text-sm text-theme-muted whitespace-nowrap">
              <span className="hidden sm:inline">Showing </span>
              <span className="font-mono font-semibold text-theme-text tabular-nums">
                {filteredProducts.length}
              </span>{' '}
              {filteredProducts.length === 1 ? 'item' : 'items'}
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <span
              id="shop-sort-label"
              className="hidden sm:inline text-xs uppercase tracking-[0.14em] text-theme-muted"
            >
              Sort by
            </span>
            <div ref={sortDropdownRef} className="relative">
              <button
                id="shop-sort-select"
                type="button"
                aria-haspopup="listbox"
                aria-expanded={sortDropdownOpen}
                aria-labelledby="shop-sort-label shop-sort-select"
                onClick={() => setSortDropdownOpen((open) => !open)}
                className="h-10 min-w-[126px] sm:min-w-[168px] px-2.5 sm:px-3 bg-theme-surface border border-theme-border-strong text-xs font-medium text-theme-text hover:border-theme-text focus:border-theme-text focus:outline-none inline-flex items-center justify-between gap-1.5 sm:gap-2 transition-colors duration-300"
              >
                <span className="truncate">{activeSortLabel}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 text-theme-muted transition-transform duration-200 ${
                    sortDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {showSortMenu && (
                <ul
                  role="listbox"
                  aria-labelledby="shop-sort-label"
                  className={`absolute right-0 top-full mt-1.5 z-30 w-48 bg-theme-surface border border-theme-border-strong shadow-lg py-1 transition-colors duration-300 ${
                    isSortMenuClosing ? 'animate-dropdown-out' : 'animate-dropdown-in'
                  }`}
                >
                  {SORT_OPTIONS.map((opt) => {
                    const selected = shopSortBy === opt.id;
                    return (
                      <li key={opt.id} role="presentation">
                        <button
                          type="button"
                          role="option"
                          aria-selected={selected}
                          onClick={() => {
                            setShopSortBy(opt.id);
                            setSortDropdownOpen(false);
                          }}
                          className={`w-full px-3 py-2 text-left text-xs flex items-center justify-between transition-colors ${
                            selected
                              ? 'bg-theme-accent text-theme-accent-fg font-semibold'
                              : 'text-theme-text hover:bg-theme-surface-hover'
                          }`}
                        >
                          <span>{opt.label}</span>
                          {selected && <Check className="h-3.5 w-3.5" />}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Desktop Sidebar Filter */}
          <aside className="hidden lg:block lg:col-span-3" aria-label="Product Filters">
            <div className="sticky top-28">{renderFilterControls(false)}</div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="bg-theme-surface border border-theme-border p-12 text-center animate-section-fade transition-colors duration-300">
                <p className="font-display text-lg font-semibold text-theme-text">
                  No products match your current filters
                </p>
                <p className="mt-2 text-sm text-theme-muted">
                  Try clearing your search or switching to another category.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 h-11 px-7 bg-theme-accent text-theme-accent-fg text-xs font-semibold tracking-[0.18em] uppercase hover:bg-theme-accent-hover transition-colors duration-300"
                >
                  RESET FILTERS
                </button>
              </div>
            ) : (
              <div
                key={`${shopCategory}-${shopPriceRange}-${shopSortBy}`}
                className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-6 animate-section-fade"
              >
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {showMobileFilter && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Filter Products"
        >
          <div
            className={`fixed inset-0 bg-black/60 backdrop-blur-xs ${
              isMobileFilterClosing ? 'animate-backdrop-out' : 'animate-backdrop-in'
            }`}
            onClick={() => setMobileFilterOpen(false)}
          />
          <div
            className={`relative z-10 w-full max-w-[88vw] sm:max-w-xs bg-theme-bg text-theme-text h-full flex flex-col shadow-2xl border-l border-theme-border transition-colors duration-300 ${
              isMobileFilterClosing ? 'animate-drawer-out' : 'animate-drawer-in'
            }`}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-theme-border shrink-0">
              <h2 className="font-display text-sm font-bold tracking-[0.18em] uppercase">
                Filter & Search
              </h2>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Close filters"
                className="h-11 w-11 flex items-center justify-center text-theme-text"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto overscroll-contain p-5"
            >
              {renderFilterControls(true)}
            </div>
            <div className="shrink-0 border-t border-theme-border bg-theme-surface px-5 py-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] flex items-center gap-2.5">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="h-11 px-4 border border-theme-border-strong text-theme-text text-[11px] font-semibold tracking-[0.14em] uppercase shrink-0"
                >
                  Reset
                </button>
              )}
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="flex-1 h-11 px-4 bg-theme-accent text-theme-accent-fg text-xs font-semibold tracking-[0.16em] uppercase"
              >
                Show {filteredProducts.length} {filteredProducts.length === 1 ? 'Item' : 'Items'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
