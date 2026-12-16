import { ArrowRight } from 'lucide-react';
import { CATEGORY_SHOWCASE, PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export function CollectionsPage() {
  const { navigateTo } = useStore();
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);

  return (
    <div className="bg-[#F5F4F1] text-[#080808]">
      {/* Header */}
      <section className="bg-[#080808] text-white border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <p className="text-[11px] uppercase tracking-[0.24em] text-neutral-400">
            TWINS FASHION / CAPSULES
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold tracking-tight uppercase">
            Collections
          </h1>
          <p className="mt-3 text-sm sm:text-base text-neutral-400 max-w-xl leading-relaxed">
            Explore curated streetwear capsules built around clean proportions, monochrome textures, and everyday versatility.
          </p>
        </div>
      </section>

      {/* Editorial Collection Blocks */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-12">
        {CATEGORY_SHOWCASE.map((item, idx) => {
          const isReversed = idx % 2 === 1;
          const matchingCount = PRODUCTS.filter(
            (p) => p.category === item.category || p.tags.includes(item.category)
          ).length;

          return (
            <div
              key={item.id}
              className="grid grid-cols-1 lg:grid-cols-12 bg-white border border-black/8 overflow-hidden"
            >
              <div
                className={`lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-[#141414] ${
                  isReversed ? 'lg:order-2' : ''
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover ${item.imagePosition || 'object-center'} transition-transform duration-700 hover:scale-105`}
                />
              </div>

              <div
                className={`lg:col-span-5 p-8 sm:p-12 flex flex-col justify-center ${
                  isReversed ? 'lg:order-1' : ''
                }`}
              >
                <span className="font-mono text-xs tracking-[0.18em] uppercase text-[#777777]">
                  0{idx + 1} · {matchingCount} Styles
                </span>
                <h2 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold tracking-tight uppercase text-[#080808]">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-neutral-600 leading-relaxed">
                  {item.subtitle}
                </p>
                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => navigateTo('shop', { category: item.category })}
                    className="h-11 px-7 bg-[#080808] text-white text-xs font-semibold tracking-[0.18em] uppercase inline-flex items-center gap-2.5 hover:bg-neutral-800 transition-colors"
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
      <section className="border-t border-black/10 bg-[#ECEAE4]/60 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#777777]">
                Seasonal Highlights
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold uppercase text-[#080808]">
                Latest Arrivals
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigateTo('shop', { category: 'New Arrivals' })}
              className="text-xs font-semibold tracking-[0.16em] uppercase hover:underline inline-flex items-center gap-1.5"
            >
              View All
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
