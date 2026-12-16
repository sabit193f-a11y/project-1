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
    <div className="bg-[#F5F4F1] text-[#080808]">
      {/* Dark Editorial Hero */}
      <section className="relative bg-[#080808] text-white overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-[11px] uppercase tracking-[0.24em] text-neutral-400">
                ABOUT TWINS FASHION
              </p>
              <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[0.98] uppercase">
                MORE THAN FASHION.
                <br />
                IT&apos;S YOUR IDENTITY.
              </h1>
              <p className="mt-6 text-base sm:text-lg text-neutral-300 leading-relaxed max-w-xl">
                TWINS FASHION is a clothing brand focused on modern style, confidence, and everyday fashion. We believe that what you wear is a reflection of who you are.
              </p>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <button
                  type="button"
                  onClick={() => navigateTo('shop', { category: 'All' })}
                  className="h-12 px-7 bg-white text-[#080808] text-xs font-semibold tracking-[0.18em] uppercase inline-flex items-center gap-2.5 hover:bg-neutral-200 transition-colors"
                >
                  EXPLORE SHOP
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('contact')}
                  className="h-12 px-7 border border-white/50 text-white text-xs font-semibold tracking-[0.18em] uppercase hover:bg-white hover:text-[#080808] transition-colors"
                >
                  VISIT STORE
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center justify-center p-10 border border-white/15 bg-white/[0.03]">
              <div className="w-52 h-52 sm:w-64 sm:h-64 overflow-hidden">
                <BrandLogo tone="dark" variant="full" className="w-full h-full" />
              </div>
              <p className="mt-4 font-display text-xs tracking-[0.22em] uppercase text-neutral-300 text-center">
                {BRAND_INFO.slogan}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Storytelling Split */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 aspect-[4/3] bg-[#141414] overflow-hidden">
            <img
              src={BRAND_INFO.editorialArrivalsImage}
              alt="TWINS FASHION editorial streetwear look"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#777777]">
              Our Perspective
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#080808] leading-tight">
              Built For Everyday Confidence
            </h2>
            <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
              From heavyweight oversized tees to structured casual shirts, TWINS FASHION curates contemporary essentials for young and fashion-conscious individuals in Kishoreganj and beyond. Every piece balances clean black-and-white minimalism with wearable everyday comfort.
            </p>
            <div className="pt-2 border-t border-black/10 grid grid-cols-2 gap-6 text-sm">
              <div>
                <span className="block text-[11px] uppercase tracking-[0.16em] text-[#777777]">
                  Location
                </span>
                <span className="mt-1 block font-medium text-[#080808]">
                  {BRAND_INFO.address}
                </span>
              </div>
              <div>
                <span className="block text-[11px] uppercase tracking-[0.16em] text-[#777777]">
                  Direct Contact
                </span>
                <span className="mt-1 block font-mono font-medium text-[#080808]">
                  {BRAND_INFO.phoneDisplay}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Values */}
      <section className="bg-white border-t border-black/10 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#777777]">
              Brand Values
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold uppercase text-[#080808]">
              What Defines Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {BRAND_VALUES.map((val) => (
              <div key={val.title} className="bg-[#F5F4F1] border border-black/8 p-7 sm:p-8">
                <span className="font-mono text-xs font-medium text-[#777777]">
                  {val.number}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold uppercase text-[#080808]">
                  {val.title}
                </h3>
                <p className="mt-3 text-sm text-neutral-600 leading-relaxed">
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
