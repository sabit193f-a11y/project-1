import { ArrowRight } from 'lucide-react';
import { CURATED_CATEGORIES } from '../data/categories';
import { CATEGORY_SHOWCASE, PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { getCategoryProductCount } from '../utils/storeLogic';
import { ProductCard } from '../components/ProductCard';
import { ProductVisual } from '../components/ProductVisual';

export function CollectionsPage() {
  const { navigateTo } = useStore();
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);
  const merchandisingHighlights = CURATED_CATEGORIES.filter(
    (c) => c.category === 'New Arrivals' || c.category === 'Best Sellers' || c.category === 'Sale / Discount'
  );

  return (
    <div className="bg-theme-bg text-theme-text transition-colors duration-300">
      {/* Header */}
      <section className="bg-theme-banner text-theme-text border-b border-theme-border transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
          <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.24em] text-theme-muted">
            TWINS FASHION / CAPSULES
          </p>
          <h1 className="mt-1.5 sm:mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight uppercase">
            Collections
          </h1>
          <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-theme-muted max-w-xl leading-relaxed">
            Explore curated streetwear capsules built around clean proportions, monochrome textures, and everyday versatility.
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            {merchandisingHighlights.map((highlight) => {
              const count = getCategoryProductCount(PRODUCTS, highlight.category);
              return (
                <button
                  key={highlight.id}
                  type="button"
                  onClick={() => navigateTo('shop', { category: highlight.category })}
                  className="group flex items-center justify-between gap-3 bg-theme-surface border border-theme-border px-4 py-3.5 text-left hover:border-theme-text transition-colors duration-300"
                >
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold uppercase tracking-[0.08em] text-theme-text">
                      {highlight.label}
                    </p>
                    <p className="mt-0.5 text-xs text-theme-muted truncate">
                      {highlight.description}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-theme-text tabular-nums inline-flex items-center gap-1.5">
                    {count}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial Collection Blocks */}
      <section className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-6 sm:space-y-12">
        {CATEGORY_SHOWCASE.map((item, idx) => {
          const isReversed = idx % 2 === 1;
          const matchingCount = getCategoryProductCount(PRODUCTS, item.category);
          const numberLabel = String(idx + 1).padStart(2, '0');

          return (
            <div
              key={item.id}
              className="grid grid-cols-1 lg:grid-cols-12 bg-theme-surface border border-theme-border overflow-hidden transition-colors duration-300"
            >
              <div
                className={`lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-theme-studio ${
                  isReversed ? 'lg:order-2' : ''
                }`}
              >
                {item.visualVariant && item.visualVariant !== 'photo' ? (
                  <div className="h-full w-full transition-transform duration-700 hover:scale-105">
                    <ProductVisual
                      src={item.image}
                      alt={item.title}
                      title={item.title}
                      variant={item.visualVariant}
                      colorName={item.colorName}
                      loading="lazy"
                      disableHoverZoom
                    />
                  </div>
                ) : (
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    data-protected-media="true"
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover ${item.imagePosition || 'object-center'} transition-transform duration-700 hover:scale-105`}
                  />
                )}
              </div>

              <div
                className={`lg:col-span-5 p-5 sm:p-12 flex flex-col justify-center ${
                  isReversed ? 'lg:order-1' : ''
                }`}
              >
                <span className="font-mono text-xs tracking-[0.18em] uppercase text-theme-muted">
                  {numberLabel} · {matchingCount} {matchingCount === 1 ? 'Style' : 'Styles'}
                </span>
                <h2 className="mt-2 sm:mt-3 font-display text-xl sm:text-3xl font-extrabold tracking-tight uppercase text-theme-text">
                  {item.title}
                </h2>
                <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-theme-text-secondary leading-relaxed">
                  {item.subtitle}
                </p>
                <div className="mt-5 sm:mt-7">
                  <button
                    type="button"
                    onClick={() => navigateTo('shop', { category: item.category })}
                    className="w-full sm:w-auto justify-center h-11 px-6 sm:px-7 bg-theme-accent text-theme-accent-fg text-xs font-semibold tracking-[0.18em] uppercase inline-flex items-center gap-2.5 hover:bg-theme-accent-hover transition-colors duration-300"
                  >
                    SHOP {item.title}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Latest Drops Grid */}
      <section className="border-t border-theme-border bg-theme-surface-subtle py-10 sm:py-16 transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-6 sm:mb-8">
            <div>
              <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] text-theme-muted">
                Seasonal Highlights
              </p>
              <h2 className="mt-1 font-display text-xl sm:text-3xl font-bold uppercase text-theme-text">
                Latest Arrivals
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigateTo('shop', { category: 'New Arrivals' })}
              className="text-xs font-semibold tracking-[0.16em] uppercase hover:underline inline-flex items-center gap-1.5 text-theme-text shrink-0"
            >
              View All
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
