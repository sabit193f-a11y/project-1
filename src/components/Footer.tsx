import { MapPin, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/brand';
import { useStore } from '../context/StoreContext';
import { FilterCategory } from '../types';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const { navigateTo } = useStore();

  const categoryLinks: { label: string; category: FilterCategory }[] = [
    { label: "Men's Collection", category: "Men's Collection" },
    { label: 'T-Shirts', category: 'T-Shirts' },
    { label: 'Shirts', category: 'Shirts' },
    { label: 'New Arrivals', category: 'New Arrivals' },
  ];

  return (
    <footer className="bg-theme-footer text-theme-text border-t border-theme-border transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12">
          {/* Column 1: Brand Identity */}
          <div className="space-y-3.5 sm:space-y-4">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="text-left block"
              aria-label="TWINS FASHION Home"
            >
              <div className="w-20 h-20 sm:w-28 sm:h-28 overflow-hidden">
                <BrandLogo tone="auto" variant="full" className="w-full h-full" />
              </div>
            </button>
            <p className="font-display text-sm tracking-[0.16em] uppercase text-theme-text">
              {BRAND_INFO.slogan}
            </p>
            <p className="text-sm text-theme-muted leading-relaxed max-w-xs">
              Modern streetwear and everyday essentials designed for confidence, clean proportion, and lasting style.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-display text-xs font-semibold tracking-[0.2em] uppercase text-theme-muted mb-3.5 sm:mb-5">
              Quick Links
            </h3>
            <ul className="space-y-1.5 sm:space-y-3 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('home')}
                  className="py-1 sm:py-0 text-theme-text-secondary hover:text-theme-text transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('shop', { category: 'All' })}
                  className="py-1 sm:py-0 text-theme-text-secondary hover:text-theme-text transition-colors"
                >
                  Shop All
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('collections')}
                  className="py-1 sm:py-0 text-theme-text-secondary hover:text-theme-text transition-colors"
                >
                  Collections
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('wishlist')}
                  className="py-1 sm:py-0 text-theme-text-secondary hover:text-theme-text transition-colors"
                >
                  Wishlist
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('about')}
                  className="py-1 sm:py-0 text-theme-text-secondary hover:text-theme-text transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('contact')}
                  className="py-1 sm:py-0 text-theme-text-secondary hover:text-theme-text transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Shop Categories */}
          <div>
            <h3 className="font-display text-xs font-semibold tracking-[0.2em] uppercase text-theme-muted mb-3.5 sm:mb-5">
              Shop Categories
            </h3>
            <ul className="space-y-1.5 sm:space-y-3 text-sm">
              {categoryLinks.map((item) => (
                <li key={item.category}>
                  <button
                    type="button"
                    onClick={() => navigateTo('shop', { category: item.category })}
                    className="py-1 sm:py-0 text-theme-text-secondary hover:text-theme-text transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Social */}
          <div>
            <h3 className="font-display text-xs font-semibold tracking-[0.2em] uppercase text-theme-muted mb-3.5 sm:mb-5">
              Store & Contact
            </h3>
            <ul className="space-y-3 text-sm text-theme-text-secondary">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-theme-muted" />
                <span>{BRAND_INFO.address}</span>
              </li>
              <li>
                <a
                  href={BRAND_INFO.phoneTel}
                  className="inline-flex items-center gap-2.5 py-1 sm:py-0 hover:text-theme-text transition-colors"
                >
                  <Phone className="h-4 w-4 shrink-0 text-theme-muted" />
                  <span className="font-mono tabular-nums">{BRAND_INFO.phoneIntl}</span>
                </a>
              </li>
            </ul>

            <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <a
                href={BRAND_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TWINS FASHION on Facebook"
                className="flex-1 sm:flex-initial justify-center min-h-[44px] sm:min-h-0 inline-flex items-center gap-2 border border-theme-border-strong bg-theme-surface px-3.5 py-2 text-xs tracking-[0.14em] uppercase text-theme-text hover:bg-theme-accent hover:text-theme-accent-fg hover:border-theme-accent transition-colors duration-300"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.5 9H16l-.5 3h-2v9h-3.2v-9H8.5V9h1.8V7.2c0-2.1 1.1-3.7 3.7-3.7h2.2v2.9h-1.4c-.9 0-1.3.4-1.3 1.2V9z" />
                </svg>
                Facebook
              </a>
              <a
                href={BRAND_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with TWINS FASHION on WhatsApp"
                className="flex-1 sm:flex-initial justify-center min-h-[44px] sm:min-h-0 inline-flex items-center gap-2 border border-theme-border-strong bg-theme-surface px-3.5 py-2 text-xs tracking-[0.14em] uppercase text-theme-text hover:bg-theme-accent hover:text-theme-accent-fg hover:border-theme-accent transition-colors duration-300"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.07c-.24.68-1.4 1.3-1.94 1.38-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07s.77-2.18 1.04-2.48c.27-.3.6-.37.8-.37.2 0 .4 0 .58.01.18.01.43-.07.68.52.25.6.85 2.07.92 2.22.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.3.76 1.26 1.63 2.04 1.12 1 2.07 1.31 2.37 1.46.3.15.47.12.65-.07.18-.2.74-.86.94-1.15.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.34.08.12.08.7-.16 1.38z" />
                </svg>
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-theme-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-theme-muted">
          <p className="tracking-[0.14em] uppercase">
            © 2026 TWINS FASHION. ALL RIGHTS RESERVED.
          </p>
          <p className="text-theme-muted">
            Demo storefront — catalog prices and availability are illustrative; orders submit directly via WhatsApp.
          </p>
        </div>
      </div>
    </footer>
  );
}
