import { ArrowRight } from 'lucide-react';
import { BRAND_INFO } from '../data/brand';
import { useStore } from '../context/StoreContext';
import { BrandLogo } from '../components/BrandLogo';

const BRAND_VALUES = [
  {
    number: '01.',
    title: 'Modern Style',
    description:
      'Clean architectural silhouettes and everyday streetwear pieces designed to fit effortlessly into your daily rotation.',
  },
  {
    number: '02.',
    title: 'Everyday Confidence',
    description:
      'Every garment is curated with proportion, comfort, and bold monochrome clarity so you step out feeling your best.',
  },
  {
    number: '03.',
    title: 'Focused Identity',
    description:
      'Minimalist details, sharp contrasts, and authentic craftsmanship without unnecessary clutter or distraction.',
  },
];

export function AboutPage() {
  const { navigateTo } = useStore();

  return (
    <div className="bg-theme-bg text-theme-text transition-colors duration-300">
      {/* Editorial Hero */}
      <section className="relative bg-theme-banner text-theme-text border-b border-theme-border overflow-hidden transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.24em] text-theme-muted">
                ABOUT TWINS FASHION
              </p>
              <h1 className="mt-3 sm:mt-4 font-display text-[30px] sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[0.98] uppercase text-theme-text">
                MORE THAN FASHION.
                <br />
                IT&apos;S YOUR IDENTITY.
              </h1>
              <p className="mt-4 sm:mt-6 text-sm sm:text-lg text-theme-text-secondary leading-relaxed max-w-xl">
                TWINS FASHION is a clothing brand focused on modern style, confidence, and everyday fashion. We believe that what you wear is a reflection of who you are.
              </p>
              <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-3.5">
                <button
                  type="button"
                  onClick={() => navigateTo('shop', { category: 'All' })}
                  className="w-full sm:w-auto justify-center h-12 px-7 bg-theme-accent text-theme-accent-fg text-xs font-semibold tracking-[0.18em] uppercase inline-flex items-center gap-2.5 hover:bg-theme-accent-hover transition-colors duration-300"
                >
                  EXPLORE SHOP
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('contact')}
                  className="w-full sm:w-auto justify-center h-12 px-7 border border-theme-border-strong text-theme-text text-xs font-semibold tracking-[0.18em] uppercase hover:bg-theme-accent hover:text-theme-accent-fg transition-colors duration-300"
                >
                  VISIT STORE
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 sm:p-10 border border-theme-border bg-theme-surface transition-colors duration-300">
              <div className="w-40 h-40 sm:w-64 sm:h-64 overflow-hidden">
                <BrandLogo tone="auto" variant="full" className="w-full h-full" />
              </div>
              <p className="mt-4 font-display text-xs tracking-[0.22em] uppercase text-theme-muted text-center">
                {BRAND_INFO.slogan}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Storytelling Split */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 w-full max-w-[460px] lg:max-w-[500px] mx-auto aspect-[3/4] bg-theme-studio overflow-hidden transition-colors duration-300">
            <img
              src={BRAND_INFO.editorialArrivalsImage}
              alt="TWINS FASHION Men's Style editorial magazine lookbook"
              width={735}
              height={1041}
              loading="lazy"
              decoding="async"
              draggable={false}
              data-protected-media="true"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div className="lg:col-span-6 space-y-4 sm:space-y-6">
            <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.24em] text-theme-muted">
              Our Perspective
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-theme-text leading-tight">
              Built For Everyday Confidence
            </h2>
            <p className="text-sm sm:text-base text-theme-text-secondary leading-relaxed">
              From heavyweight oversized tees to structured casual shirts, TWINS FASHION curates contemporary essentials for young and fashion-conscious individuals in Kishoreganj and beyond. Every piece balances clean black-and-white minimalism with wearable everyday comfort.
            </p>
            <div className="pt-3 sm:pt-2 border-t border-theme-border grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 text-sm">
              <div>
                <span className="block text-[11px] uppercase tracking-[0.16em] text-theme-muted">
                  Location
                </span>
                <span className="mt-1 block font-medium text-theme-text select-text">
                  {BRAND_INFO.address}
                </span>
              </div>
              <div>
                <span className="block text-[11px] uppercase tracking-[0.16em] text-theme-muted">
                  Direct Contact
                </span>
                <span className="mt-1 block font-mono font-medium text-theme-text select-text">
                  {BRAND_INFO.phoneDisplay}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Values */}
      <section className="bg-theme-surface dark:bg-theme-surface-subtle border-t border-theme-border py-10 sm:py-20 transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 sm:mb-10">
            <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] text-theme-muted">
              Brand Values
            </p>
            <h2 className="mt-1 font-display text-xl sm:text-3xl font-bold uppercase text-theme-text">
              What Defines Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8">
            {BRAND_VALUES.map((val) => (
              <div
                key={val.title}
                className="bg-theme-bg border border-theme-border p-5 sm:p-8 transition-colors duration-300"
              >
                <span className="font-mono text-xs font-medium text-theme-muted">
                  {val.number}
                </span>
                <h3 className="mt-2.5 sm:mt-3 font-display text-lg sm:text-xl font-bold uppercase text-theme-text">
                  {val.title}
                </h3>
                <p className="mt-2.5 sm:mt-3 text-sm text-theme-text-secondary leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
