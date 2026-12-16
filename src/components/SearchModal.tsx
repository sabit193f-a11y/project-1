import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { filterAndSortProducts, formatBDT } from '../utils/storeLogic';
import { ProductVisual } from './ProductVisual';

export function SearchModal() {
  const { isSearchOpen, setIsSearchOpen, navigateTo } = useStore();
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

  if (!isSearchOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigateTo('shop', { category: 'All', searchQuery: query.trim() });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search TWINS FASHION catalog"
    >
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-xs"
        onClick={() => setIsSearchOpen(false)}
      />

      <div className="relative z-10 w-full max-w-2xl bg-white text-[#080808] border border-black/15 shadow-2xl animate-modal-in">
        <form onSubmit={handleSubmit} className="flex items-center border-b border-black/10 px-4">
          <Search className="h-5 w-5 text-[#777777] shrink-0" />
          <label htmlFor="global-search-input" className="sr-only">
            Search products
          </label>
          <input
            id="global-search-input"
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search t-shirts, shirts, hoodies, outfits..."
            className="w-full h-14 px-3 text-sm bg-transparent text-[#080808] placeholder:text-[#777777] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setIsSearchOpen(false)}
            aria-label="Close search"
            className="h-10 w-10 flex items-center justify-center text-[#777777] hover:text-[#080808]"
          >
            <X className="h-5 w-5" />
          </button>
        </form>

        <div className="p-4 sm:p-5 max-h-[65vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] uppercase tracking-[0.16em] text-[#777777]">
              {query.trim() ? `Matches (${results.length})` : 'Popular Styles'}
            </span>
            <button
              type="button"
              onClick={() =>
                navigateTo('shop', { category: 'All', searchQuery: query.trim() })
              }
              className="text-xs font-medium uppercase tracking-[0.12em] text-[#080808] hover:underline inline-flex items-center gap-1"
            >
              View in Shop
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {results.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm text-[#777777]">
                No pieces found matching "{query}".
              </p>
              <button
                type="button"
                onClick={() => navigateTo('shop', { category: 'All', searchQuery: '' })}
                className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] underline"
              >
                Browse All Products
              </button>
            </div>
          ) : (
            <div className="divide-y divide-black/8">
              {results.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo('product', { productSlug: item.slug })}
                  className="w-full flex items-center gap-4 py-3 text-left hover:bg-[#F5F4F1] px-2 transition-colors"
                >
                  <div className="h-14 w-14 shrink-0 bg-[#ECEAE4] overflow-hidden">
                    <ProductVisual
                      src={item.image}
                      alt={item.name}
                      title={item.name}
                      variant={item.visualVariant}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#777777]">
                      {item.category}
                    </p>
                    <p className="font-display text-sm font-semibold text-[#080808] truncate">
                      {item.name}
                    </p>
                  </div>
                  <span className="font-mono text-sm font-medium text-[#080808] tabular-nums shrink-0">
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
