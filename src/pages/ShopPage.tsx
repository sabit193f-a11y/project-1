import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { FilterCategory, SortOption } from '../types';
import { filterAndSortProducts } from '../utils/storeLogic';
import { ProductCard } from '../components/ProductCard';

const CATEGORIES: FilterCategory[] = [
  'All',
  "Men's Collection",
  'T-Shirts',
  'Shirts',
  'New Arrivals',
];

const PRICE_RANGES: { id: 'all' | 'under-1500' | '1500-2500' | 'over-2500'; label: string }[] = [
  { id: 'all', label: 'All Prices' },
  { id: 'under-1500', label: 'Under ৳1,500' },
  { id: '1500-2500', label: '৳1,500 – ৳2,500' },
  { id: 'over-2500', label: 'Over ৳2,500' },
];

export function ShopPage() {
  const { shopCategory, setShopCategory, shopSearch, setShopSearch } = useStore();
  const [priceRange, setPriceRange] = useState<'all' | 'under-1500' | '1500-2500' | 'over-2500'>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(PRODUCTS, {
        category: shopCategory,
        searchQuery: shopSearch,
        priceRange,
        sortBy,
      }),
    [shopCategory, shopSearch, priceRange, sortBy]
  );

  const hasActiveFilters =
    shopCategory !== 'All' || shopSearch.trim() !== '' || priceRange !== 'all';

  const resetFilters = () => {
    setShopCategory('All');
    setShopSearch('');
    setPriceRange('all');
    setSortBy('featured');
  };

  const renderFilterControls = (inDrawer = false) => (
    <div className="space-y-8">
      {/* Search inside Shop */}
      <div>
        <label
          htmlFor={inDrawer ? 'mobile-shop-search' : 'desktop-shop-search'}
          className="block font-display text-xs font-bold tracking-[0.18em] uppercase text-[#080808] mb-3"
        >
          Search Pieces
        </label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#777777]" />
          <input
            id={inDrawer ? 'mobile-shop-search' : 'desktop-shop-search'}
            type="search"
            value={shopSearch}
            onChange={(e) => setShopSearch(e.target.value)}
            placeholder="Search name or fabric..."
            className="w-full h-10 pl-9 pr-3 bg-white border border-black/15 text-sm text-[#080808] placeholder:text-[#777777] focus:border-[#080808] focus:outline-none"
          />
        </div>
      </div>

      {/* Category Filters */}
      <div>
        <h3 className="font-display text-xs font-bold tracking-[0.18em] uppercase text-[#080808] mb-3">
          Category
        </h3>
        <div className="flex flex-col gap-1.5">
          {CATEGORIES.map((cat) => {
            const active = shopCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setShopCategory(cat);
                  if (inDrawer) setMobileFilterOpen(false);
                }}
                aria-pressed={active}
                className={`w-full text-left px-3 py-2 text-sm transition-colors border ${
                  active
                    ? 'bg-[#080808] text-white border-[#080808] font-medium'
                    : 'bg-white text-[#080808] border-black/10 hover:border-[#080808]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Filters */}
      <div>
        <h3 className="font-display text-xs font-bold tracking-[0.18em] uppercase text-[#080808] mb-3">
          Price Range (BDT)
        </h3>
        <div className="flex flex-col gap-1.5">
          {PRICE_RANGES.map((range) => {
            const active = priceRange === range.id;
            return (
              <button
                key={range.id}
                type="button"
                onClick={() => {
                  setPriceRange(range.id);
                  if (inDrawer) setMobileFilterOpen(false);
                }}
                aria-pressed={active}
                className={`w-full text-left px-3 py-2 text-sm transition-colors border ${
                  active
                    ? 'bg-[#080808] text-white border-[#080808] font-medium'
                    : 'bg-white text-[#080808] border-black/10 hover:border-[#080808]'
                }`}
              >
                {range.label}
              </button>
            );
          })}
        </div>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={resetFilters}
          className="w-full h-10 border border-black/20 text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#080808] hover:text-white transition-colors"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="bg-[#F5F4F1] min-h-[75vh]">
      {/* Page Banner */}
      <div className="bg-[#080808] text-white border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
          <p className="text-[11px] uppercase tracking-[0.24em] text-neutral-400">
            TWINS FASHION / STOREFRONT
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase">
            {shopCategory === 'All' ? 'Shop All Styles' : shopCategory}
          </h1>
          <p className="mt-2 text-sm text-neutral-400 max-w-xl">
            Curated streetwear essentials, heavyweight cotton tees, and tailored everyday layers.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        {/* Top Utility Bar: Result Count + Mobile Filter Trigger + Sort */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-black/10">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden h-10 px-4 bg-white border border-black/15 text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center gap-2 hover:border-[#080808]"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </button>
            <p className="text-sm text-[#777777]">
              Showing{' '}
              <span className="font-mono font-semibold text-[#080808] tabular-nums">
                {filteredProducts.length}
              </span>{' '}
              {filteredProducts.length === 1 ? 'item' : 'items'}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <label
              htmlFor="shop-sort-select"
              className="text-xs uppercase tracking-[0.14em] text-[#777777]"
            >
              Sort by
            </label>
            <select
              id="shop-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="h-10 px-3 bg-white border border-black/15 text-xs font-medium text-[#080808] focus:border-[#080808] focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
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
              <div className="bg-white border border-black/10 p-12 text-center">
                <p className="font-display text-lg font-semibold text-[#080808]">
                  No products match your current filters
                </p>
                <p className="mt-2 text-sm text-[#777777]">
                  Try clearing your search or switching to another category.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 h-11 px-7 bg-[#080808] text-white text-xs font-semibold tracking-[0.18em] uppercase hover:bg-neutral-800 transition-colors"
                >
                  RESET FILTERS
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Filter Products"
        >
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="relative z-10 w-full max-w-xs bg-[#F5F4F1] h-full p-6 overflow-y-auto shadow-2xl animate-drawer-in">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-black/10">
              <h2 className="font-display text-sm font-bold tracking-[0.18em] uppercase">
                Filter & Search
              </h2>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Close filters"
                className="h-10 w-10 flex items-center justify-center text-[#080808]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {renderFilterControls(true)}
          </div>
        </div>
      )}
    </div>
  );
}
