import { ArrowRight, Headphones, Layers, ShieldCheck, ShoppingBag } from 'lucide-react';
import { BRAND_INFO, STORE_BENEFITS } from '../data/brand';
import { CATEGORY_SHOWCASE, PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { BrandLogo } from '../components/BrandLogo';
import { ProductCard } from '../components/ProductCard';
import { ProductVisual } from '../components/ProductVisual';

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
    <div className="bg-theme-bg text-theme-text transition-colors duration-300">
      {/* 1. HERO SECTION */}
      <section className="relative w-full bg-theme-hero text-theme-text border-b border-theme-border overflow-hidden transition-colors duration-300">
        <div className="relative min-h-[380px] sm:min-h-[600px] lg:min-h-[660px] flex items-center">
          {/* Background Urban Concrete Streetwear Photography */}
          <img
            src={BRAND_INFO.heroImage}
            alt="TWINS FASHION streetwear model in oversized dark brown t-shirt, cap, and cargo pants against raw concrete urban architecture"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            draggable={false}
            data-protected-media="true"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-[72%_18%] sm:object-center"
          />

          {/* Theme-Responsive Gradient Scrims for Guaranteed Text Legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#F5F4F1]/96 via-[#F5F4F1]/82 to-[#F5F4F1]/30 sm:via-[#F5F4F1]/68 sm:to-[#F5F4F1]/15 dark:from-[#080808]/95 dark:via-[#080808]/80 dark:to-[#080808]/35 sm:dark:via-[#080808]/65 sm:dark:to-[#080808]/25 transition-colors duration-300"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#F5F4F1]/90 via-transparent to-[#F5F4F1]/30 sm:from-[#F5F4F1]/85 sm:to-[#F5F4F1]/25 dark:from-[#080808]/85 dark:via-transparent dark:to-black/35 sm:dark:from-[#080808]/80 sm:dark:to-black/30 transition-colors duration-300"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-0 bg-gradient-to-l from-[#F5F4F1]/75 via-transparent to-transparent dark:from-[#080808]/60 transition-colors duration-300"
          />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-24">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
              <div className="max-w-xl animate-fade-up">
                <p className="text-[10.5px] sm:text-xs font-medium tracking-[0.22em] sm:tracking-[0.26em] uppercase text-theme-text-secondary">
                  {BRAND_INFO.heroKicker}
                </p>

                <h1 className="mt-3 sm:mt-4 font-display text-[38px] sm:text-6xl lg:text-[76px] font-extrabold tracking-[-0.02em] leading-[0.94] uppercase text-theme-text whitespace-pre-line">
                  {BRAND_INFO.heroTitle}
                </h1>

                <p className="mt-4 sm:mt-5 text-[13.5px] sm:text-base text-theme-text-secondary leading-relaxed max-w-md">
                  {BRAND_INFO.heroDescription}
                </p>

                <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5">
                  <button
                    type="button"
                    onClick={() => navigateTo('shop', { category: 'All' })}
                    className="w-full sm:w-auto justify-center h-12 px-6 sm:px-7 bg-theme-accent text-theme-accent-fg text-xs font-semibold tracking-[0.2em] uppercase inline-flex items-center gap-3 hover:bg-theme-accent-hover transition-colors duration-300 whitespace-nowrap"
                  >
                    SHOP NOW
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateTo('collections')}
                    className="w-full sm:w-auto justify-center h-12 px-6 sm:px-7 border border-theme-text text-theme-text text-xs font-semibold tracking-[0.2em] uppercase inline-flex items-center gap-2.5 hover:bg-theme-accent hover:text-theme-accent-fg transition-colors duration-300 whitespace-nowrap"
                  >
                    EXPLORE COLLECTION
                  </button>
                </div>
              </div>

              {/* Prominent TWINS FASHION Brand Anchor */}
              <div className="hidden lg:flex flex-col items-end text-right shrink-0">
                <div className="w-28 h-28 overflow-hidden mb-3">
                  <BrandLogo tone="auto" variant="full" className="w-full h-full" />
                </div>
                <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-theme-muted">
                  KISHOREGANJ · BANGLADESH
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SHOP BY CATEGORY (4 CARDS) */}
      <section className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="flex items-end justify-between gap-4 mb-5 sm:mb-7">
          <div>
            <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] text-theme-muted transition-colors duration-300">
              Curated Categories
            </p>
            <h2 className="mt-1 font-display text-xl sm:text-3xl font-bold tracking-tight uppercase text-theme-text transition-colors duration-300">
              Shop By Category
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {CATEGORY_SHOWCASE.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => navigateTo('shop', { category: cat.category })}
              className="group relative aspect-[4/5] sm:aspect-[4/3] w-full overflow-hidden bg-theme-studio border border-theme-border text-left focus-visible:outline-theme-text transition-colors duration-300"
            >
              {cat.visualVariant && cat.visualVariant !== 'photo' ? (
                <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105">
                  <ProductVisual
                    src={cat.image}
                    alt={cat.title}
                    title={cat.title}
                    variant={cat.visualVariant}
                    colorName={cat.colorName}
                    loading="lazy"
                    disableHoverZoom
                  />
                </div>
              ) : (
                <img
                  src={cat.image}
                  alt={cat.title}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  data-protected-media="true"
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover ${cat.imagePosition || 'object-center'} brightness-95 contrast-105 transition-transform duration-500 ease-out group-hover:scale-105`}
                />
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent transition-opacity duration-300 group-hover:from-black/90"
              />
              <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5 text-white">
                <h3 className="font-display text-sm sm:text-lg font-bold tracking-[0.06em] sm:tracking-[0.08em] uppercase leading-tight">
                  {cat.title}
                </h3>
                <span className="mt-1 sm:mt-1.5 inline-flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs tracking-[0.14em] sm:tracking-[0.16em] uppercase text-neutral-200 group-hover:text-white">
                  SHOP NOW
                  <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 3. NEW ARRIVALS EDITORIAL SECTION */}
      <section className="bg-theme-surface-alt border-y border-theme-border transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-4 py-9 sm:py-16 lg:pr-8 flex flex-col justify-center">
              <p className="text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.24em] text-theme-muted">
                New Arrivals
              </p>
              <h2 className="mt-2.5 sm:mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[0.95] uppercase text-theme-text">
                FRESH
                <br />
                NEW LOOKS.
              </h2>
              <p className="mt-3 sm:mt-4 text-sm sm:text-base text-theme-text-secondary leading-relaxed max-w-sm">
                Discover the latest fashion pieces and redefine your everyday wardrobe with TWINS FASHION.
              </p>
              <div className="mt-6 sm:mt-7">
                <button
                  type="button"
                  onClick={() => navigateTo('shop', { category: 'New Arrivals' })}
                  className="w-full sm:w-auto justify-center h-11 px-7 bg-theme-accent text-theme-accent-fg text-xs font-semibold tracking-[0.18em] uppercase inline-flex items-center gap-3 hover:bg-theme-accent-hover transition-colors duration-300"
                >
                  DISCOVER NOW
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Center Editorial Portrait */}
            <div className="lg:col-span-5 relative w-full max-w-[440px] lg:max-w-none mx-auto aspect-[3/4] overflow-hidden bg-theme-studio">
              <img
                src={BRAND_INFO.editorialArrivalsImage}
                alt="TWINS FASHION Men's Style editorial magazine cover featuring denim lookbook"
                width={735}
                height={1041}
                loading="lazy"
                decoding="async"
                draggable={false}
                data-protected-media="true"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>

            {/* Right Secondary Brand Message & Official Emblem */}
            <div className="lg:col-span-3 py-5 sm:py-16 lg:pl-10 flex flex-row sm:flex-col justify-between sm:justify-center items-center sm:items-start lg:items-end lg:text-right gap-4 sm:gap-0">
              <div>
                <p className="font-display text-sm sm:text-xl font-bold tracking-[0.12em] uppercase text-theme-text leading-snug">
                  SAME CONFIDENCE.
                  <br />
                  NEW STYLE.
                  <br />
                  EVERY DAY.
                </p>
                <div className="hidden sm:block my-5 h-[1px] w-16 bg-theme-border-strong" />
              </div>
              <div className="w-16 h-16 sm:w-28 sm:h-28 shrink-0 overflow-hidden">
                <BrandLogo
                  tone="auto"
                  variant="full"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BRAND BENEFITS SECTION */}
      <section className="bg-theme-surface dark:bg-theme-surface-subtle border-b border-theme-border transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 py-6 sm:py-12">
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-8">
            {STORE_BENEFITS.map((benefit) => {
              const Icon = BENEFIT_ICONS[benefit.id];
              return (
                <div key={benefit.id} className="flex items-start gap-2.5 sm:gap-4">
                  <div className="h-8 w-8 sm:h-10 sm:w-10 shrink-0 border border-theme-border flex items-center justify-center text-theme-text transition-colors duration-300">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.5} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-[11px] sm:text-xs font-bold tracking-[0.12em] sm:tracking-[0.16em] uppercase text-theme-text">
                      {benefit.title}
                    </h3>
                    <p className="mt-0.5 sm:mt-1 text-[11px] sm:text-sm text-theme-muted leading-snug sm:leading-relaxed">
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
      <section className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-10 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-6 sm:mb-9">
          <div>
            <h2 className="font-display text-xl sm:text-3xl font-bold tracking-[0.06em] uppercase text-theme-text">
              FEATURED COLLECTION
            </h2>
            <p className="mt-1 sm:mt-1.5 text-xs sm:text-sm text-theme-muted">
              Explore the latest styles from TWINS FASHION.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigateTo('shop', { category: 'All' })}
            className="inline-flex items-center gap-2 py-1 sm:py-0 text-xs font-semibold tracking-[0.16em] uppercase text-theme-text hover:underline underline-offset-4 self-start sm:self-auto"
          >
            VIEW ALL PRODUCTS
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-8 sm:mt-12 text-center">
          <button
            type="button"
            onClick={() => navigateTo('shop', { category: 'All' })}
            className="w-full sm:w-auto justify-center h-12 px-9 bg-theme-accent text-theme-accent-fg text-xs font-semibold tracking-[0.2em] uppercase inline-flex items-center gap-3 hover:bg-theme-accent-hover transition-colors duration-300"
          >
            VIEW ALL PRODUCTS
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
