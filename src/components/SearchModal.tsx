import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { useAnimatedVisibility } from '../hooks/useAnimatedVisibility';
import { filterAndSortProducts, formatBDT } from '../utils/storeLogic';
import { ProductVisual } from './ProductVisual';

export function SearchModal() {
  const { isSearchOpen, setIsSearchOpen, navigateTo } = useStore();
  const { shouldRender, isClosing } = useAnimatedVisibility(isSearchOpen, 200);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setQuery('');
      const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
      return () => window.clearTimeout(timer);
    }
  }, [isSearchOpen]);

  useEffect(() => {
    if (!isSearchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isSearchOpen, setIsSearchOpen]);

  const results = useMemo(() => {
    if (!query.trim()) return PRODUCTS.slice(0, 4);
    return filterAndSortProducts(PRODUCTS, { searchQuery: query }).slice(0, 6);
  }, [query]);

  if (!shouldRender) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigateTo('shop', { category: 'All', searchQuery: query.trim() });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-4 sm:pt-24 px-3 sm:px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search TWINS FASHION catalog"
    >
      <div
        className={`fixed inset-0 bg-black/70 backdrop-blur-xs ${
          isClosing ? 'animate-backdrop-out' : 'animate-backdrop-in'
        }`}
        onClick={() => setIsSearchOpen(false)}
      />

      <div
        className={`relative z-10 w-full max-w-2xl bg-theme-surface text-theme-text border border-theme-border shadow-2xl transition-colors duration-300 ${
          isClosing ? 'animate-modal-out' : 'animate-modal-in'
        }`}
      >
        <form onSubmit={handleSubmit} className="flex items-center border-b border-theme-border px-3 sm:px-4">
          <Search className="h-5 w-5 text-theme-muted shrink-0" />
          <label htmlFor="global-search-input" className="sr-only">
            Search products
          </label>
          <input
            id="global-search-input"
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search t-shirts, shirts, polos, hoodies, jackets..."
            className="w-full h-12 sm:h-14 px-3 text-base sm:text-sm bg-transparent text-theme-text placeholder:text-theme-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setIsSearchOpen(false)}
            aria-label="Close search"
            className="h-11 w-11 sm:h-10 sm:w-10 flex items-center justify-center text-theme-muted hover:text-theme-text transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </form>

        <div
          data-lenis-prevent
          className="p-3.5 sm:p-5 max-h-[70dvh] sm:max-h-[65vh] overflow-y-auto overscroll-contain"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] uppercase tracking-[0.16em] text-theme-muted">
              {query.trim() ? `Matches (${results.length})` : 'Popular Styles'}
            </span>
            <button
              type="button"
              onClick={() =>
                navigateTo('shop', { category: 'All', searchQuery: query.trim() })
              }
              className="text-xs font-medium uppercase tracking-[0.12em] text-theme-text hover:underline inline-flex items-center gap-1 py-1 sm:py-0"
            >
              View in Shop
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {results.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm text-theme-muted">
                No pieces found matching "{query}".
              </p>
              <button
                type="button"
                onClick={() => navigateTo('shop', { category: 'All', searchQuery: '' })}
                className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] underline text-theme-text"
              >
                Browse All Products
              </button>
            </div>
          ) : (
            <div className="divide-y divide-theme-border">
              {results.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo('product', { productSlug: item.slug })}
                  className="w-full flex items-center gap-3 sm:gap-4 py-3 text-left hover:bg-theme-surface-hover px-1.5 sm:px-2 min-h-[64px] transition-colors"
                >
                  <div className="h-14 w-14 shrink-0 bg-theme-studio overflow-hidden">
                    <ProductVisual
                      src={item.image}
                      alt={item.name}
                      title={item.name}
                      variant={item.visualVariant}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-theme-muted">
                      {item.category}
                      {item.subcategory ? ` · ${item.subcategory}` : ''}
                    </p>
                    <p className="font-display text-sm font-semibold text-theme-text truncate select-text">
                      {item.name}
                    </p>
                  </div>
                  <span className="font-mono text-sm font-medium text-theme-text tabular-nums shrink-0 select-text">
                    {formatBDT(item.price)}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
