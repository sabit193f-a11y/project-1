import { ArrowRight, Headphones, Layers, ShieldCheck, ShoppingBag } from 'lucide-react';
import { BRAND_INFO, STORE_BENEFITS } from '../data/brand';
import { CATEGORY_SHOWCASE, PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { BrandLogo } from '../components/BrandLogo';
import { ProductCard } from '../components/ProductCard';

const BENEFIT_ICONS = {
  quality: ShieldCheck,
  ordering: ShoppingBag,
  support: Headphones,
  style: Layers,
} as const;

export function HomePage() {
  const { navigateTo } = useStore();
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 8);

  return (
    <div className="bg-[#F5F4F1] text-[#080808]">
      {/* 1. HERO SECTION */}
      <section className="relative w-full bg-[#080808] text-white overflow-hidden">
        <div className="relative min-h-[540px] sm:min-h-[600px] lg:min-h-[660px] flex items-center">
          {/* Background Urban Concrete Streetwear Photography */}
          <img
            src={BRAND_INFO.heroImage}
            alt="TWINS FASHION streetwear model in oversized dark brown t-shirt, cap, and cargo pants against raw concrete urban architecture"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-[72%_18%] sm:object-center"
          />

          {/* Measured Gradient Scrim for Guaranteed Text Legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#080808]/95 via-[#080808]/75 to-[#080808]/25 sm:via-[#080808]/65"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#080808]/80 via-transparent to-black/30"
          />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
              <div className="max-w-xl animate-fade-up">
                <p className="text-[11px] sm:text-xs font-medium tracking-[0.26em] uppercase text-neutral-300">
                  {BRAND_INFO.heroKicker}
                </p>

                <h1 className="mt-4 font-display text-5xl sm:text-6xl lg:text-[76px] font-extrabold tracking-[-0.02em] leading-[0.94] uppercase text-white whitespace-pre-line">
                  {BRAND_INFO.heroTitle}
                </h1>

                <p className="mt-5 text-sm sm:text-base text-neutral-300 leading-relaxed max-w-md">
                  {BRAND_INFO.heroDescription}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => navigateTo('shop', { category: 'All' })}
                    className="h-12 px-7 bg-white text-[#080808] text-xs font-semibold tracking-[0.2em] uppercase inline-flex items-center gap-3 hover:bg-neutral-200 transition-colors whitespace-nowrap"
                  >
                    SHOP NOW
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateTo('collections')}
                    className="h-12 px-7 border border-white/60 text-white text-xs font-semibold tracking-[0.2em] uppercase inline-flex items-center gap-2.5 hover:bg-white hover:text-[#080808] transition-colors whitespace-nowrap"
                  >
                    EXPLORE COLLECTION
                  </button>
                </div>
              </div>

              {/* Prominent TWINS FASHION Brand Anchor */}
              <div className="hidden lg:flex flex-col items-end text-right shrink-0">
                <div className="w-28 h-28 overflow-hidden mb-3">
                  <BrandLogo tone="dark" variant="full" className="w-full h-full" />
                </div>
                <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-neutral-400">
                  KISHOREGANJ · BANGLADESH
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SHOP BY CATEGORY (4 CARDS) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="flex items-end justify-between gap-4 mb-7">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#777777]">
              Curated Categories
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight uppercase text-[#080808]">
              Shop By Category
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {CATEGORY_SHOWCASE.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => navigateTo('shop', { category: cat.category })}
              className="group relative aspect-[4/3] w-full overflow-hidden bg-[#141414] text-left focus-visible:outline-[#080808]"
            >
              <img
                src={cat.image}
                alt={cat.title}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className={`h-full w-full object-cover ${cat.imagePosition || 'object-center'} brightness-90 contrast-105 transition-transform duration-500 ease-out group-hover:scale-105`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/25 transition-opacity duration-300 group-hover:from-black/95"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <h3 className="font-display text-lg font-bold tracking-[0.08em] uppercase">
                  {cat.title}
                </h3>
                <span className="mt-1.5 inline-flex items-center gap-1.5 text-xs tracking-[0.16em] uppercase text-neutral-200 group-hover:text-white">
                  SHOP NOW
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 3. NEW ARRIVALS EDITORIAL SECTION */}
      <section className="bg-[#ECEAE4] border-y border-black/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-4 py-12 sm:py-16 lg:pr-8 flex flex-col justify-center">
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#777777]">
                New Arrivals
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[0.95] uppercase text-[#080808]">
                FRESH
                <br />
                NEW LOOKS.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-neutral-700 leading-relaxed max-w-sm">
                Discover the latest fashion pieces and redefine your everyday wardrobe with TWINS FASHION.
              </p>
              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => navigateTo('shop', { category: 'New Arrivals' })}
                  className="h-11 px-7 bg-[#080808] text-white text-xs font-semibold tracking-[0.18em] uppercase inline-flex items-center gap-3 hover:bg-neutral-800 transition-colors"
                >
                  DISCOVER NOW
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Center Editorial Portrait */}
            <div className="lg:col-span-5 relative min-h-[340px] sm:min-h-[420px] overflow-hidden bg-[#DCD9D0]">
              <img
                src={BRAND_INFO.editorialArrivalsImage}
                alt="TWINS FASHION New Arrivals lookbook model seated on concrete steps"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>

            {/* Right Secondary Brand Message & Official Emblem */}
            <div className="lg:col-span-3 py-10 sm:py-16 lg:pl-10 flex flex-col justify-center items-start lg:items-end lg:text-right">
              <p className="font-display text-lg sm:text-xl font-bold tracking-[0.12em] uppercase text-[#080808] leading-snug">
                SAME CONFIDENCE.
                <br />
                NEW STYLE.
                <br />
                EVERY DAY.
              </p>
              <div className="my-5 h-[1px] w-16 bg-black/25" />
              <div className="w-28 h-28 overflow-hidden">
                <BrandLogo tone="light" variant="full" className="w-full h-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BRAND BENEFITS SECTION */}
      <section className="bg-white border-b border-black/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {STORE_BENEFITS.map((benefit) => {
              const Icon = BENEFIT_ICONS[benefit.id];
              return (
                <div key={benefit.id} className="flex items-start gap-4">
                  <div className="h-10 w-10 shrink-0 border border-black/12 flex items-center justify-center text-[#080808]">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-display text-xs font-bold tracking-[0.16em] uppercase text-[#080808]">
                      {benefit.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#777777] leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. FEATURED COLLECTION (8 PRODUCTS) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[0.06em] uppercase text-[#080808]">
              FEATURED COLLECTION
            </h2>
            <p className="mt-1.5 text-sm text-[#777777]">
              Explore the latest styles from TWINS FASHION.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigateTo('shop', { category: 'All' })}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#080808] hover:underline underline-offset-4 self-start sm:self-auto"
          >
            VIEW ALL PRODUCTS
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => navigateTo('shop', { category: 'All' })}
            className="h-12 px-9 bg-[#080808] text-white text-xs font-semibold tracking-[0.2em] uppercase inline-flex items-center gap-3 hover:bg-neutral-800 transition-colors"
          >
            VIEW ALL PRODUCTS
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
