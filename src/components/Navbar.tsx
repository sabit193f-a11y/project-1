import { useEffect } from 'react';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { BRAND_INFO } from '../data/brand';
import { useStore } from '../context/StoreContext';
import { AppPage } from '../types';
import { BrandLogo } from './BrandLogo';

const NAV_ITEMS: { label: string; page: AppPage }[] = [
  { label: 'HOME', page: 'home' },
  { label: 'SHOP', page: 'shop' },
  { label: 'COLLECTIONS', page: 'collections' },
  { label: 'ABOUT', page: 'about' },
  { label: 'CONTACT', page: 'contact' },
];

export function Navbar() {
  const {
    page,
    navigateTo,
    cartTotals,
    wishlist,
    setIsCartOpen,
    setIsSearchOpen,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
  } = useStore();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobileMenuOpen, setIsMobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#080808]/95 backdrop-blur-md text-white border-b border-white/10">
        {/* Top Slim Announcement Bar */}
        <div className="border-b border-white/10 bg-[#080808]">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-8 text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-neutral-300">
            <span className="truncate">{BRAND_INFO.tagline}</span>
            <span className="hidden md:inline-block shrink-0 font-mono text-[10px] text-neutral-400">
              KISHOREGANJ, BD · BDT (৳)
            </span>
          </div>
        </div>

        {/* Main 3-Zone Navigation Bar — calibrated cleanly across 768px tablet & desktop */}
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 md:gap-4 lg:gap-8 px-4 sm:px-6 lg:px-8 h-14 sm:h-16">
          {/* Zone 1: Brand Mark */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="text-left focus-visible:outline-white shrink-0"
            aria-label="TWINS FASHION Home"
          >
            <BrandLogo tone="dark" variant="compact" />
          </button>

          {/* Zone 2: Primary Nav Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center md:gap-3.5 lg:gap-7 xl:gap-9 min-w-0"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                page === item.page ||
                (item.page === 'shop' && page === 'product');
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() =>
                    navigateTo(item.page, item.page === 'shop' ? { category: 'All', searchQuery: '', priceRange: 'all', sortBy: 'featured' } : undefined)
                  }
                  className={`relative py-1 md:text-[11px] lg:text-xs font-medium md:tracking-[0.11em] lg:tracking-[0.2em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'text-white'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-white transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Right Utility Icons */}
          <div className="flex items-center gap-0.5 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search products"
              className="flex h-9 w-9 lg:h-10 lg:w-10 items-center justify-center text-neutral-300 hover:text-white transition-colors"
            >
              <Search className="h-[17px] w-[17px] lg:h-[18px] lg:w-[18px]" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={() => navigateTo('wishlist')}
              aria-label={`Open wishlist, ${wishlist.length} saved items`}
              aria-current={page === 'wishlist' ? 'page' : undefined}
              className={`relative flex h-9 lg:h-10 px-1.5 lg:px-2 items-center justify-center gap-1 transition-colors ${
                page === 'wishlist' ? 'text-white' : 'text-neutral-200 hover:text-white'
              }`}
            >
              <Heart
                className={`h-[17px] w-[17px] lg:h-[18px] lg:w-[18px] ${
                  page === 'wishlist' || wishlist.length > 0 ? 'fill-current' : ''
                }`}
                strokeWidth={1.75}
              />
              <span
                data-testid="wishlist-badge-count"
                className="font-mono text-[10px] lg:text-[11px] tabular-nums bg-white/15 text-white font-semibold min-w-[17px] h-[17px] px-1 flex items-center justify-center"
              >
                {wishlist.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Open shopping bag, ${cartTotals.itemCount} items`}
              className="relative flex h-9 lg:h-10 px-1.5 lg:px-2.5 items-center justify-center gap-1 lg:gap-1.5 text-neutral-200 hover:text-white transition-colors"
            >
              <ShoppingBag className="h-[17px] w-[17px] lg:h-[18px] lg:w-[18px]" strokeWidth={1.75} />
              <span
                data-testid="cart-badge-count"
                className="font-mono text-[10px] lg:text-[11px] tabular-nums bg-white text-[#080808] font-semibold min-w-[17px] h-[17px] lg:min-w-[18px] lg:h-[18px] px-1 flex items-center justify-center"
              >
                {cartTotals.itemCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open mobile navigation menu"
              aria-expanded={isMobileMenuOpen}
              className="flex md:hidden h-9 w-9 items-center justify-center text-neutral-200 hover:text-white transition-colors"
            >
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 w-full max-w-xs bg-[#080808] text-white border-l border-white/15 flex flex-col justify-between p-6 animate-drawer-in">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <BrandLogo tone="dark" variant="compact" />
                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Close mobile menu"
                  className="h-11 w-11 flex items-center justify-center text-neutral-300 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-8 flex flex-col gap-2" aria-label="Mobile Menu Links">
                {NAV_ITEMS.map((item) => {
                  const isActive = page === item.page;
                  return (
                    <button
                      key={item.page}
                      type="button"
                      onClick={() =>
                        navigateTo(item.page, item.page === 'shop' ? { category: 'All', searchQuery: '', priceRange: 'all', sortBy: 'featured' } : undefined)
                      }
                      className={`w-full text-left py-3.5 px-2 font-display text-lg tracking-[0.16em] uppercase border-b border-white/10 transition-colors ${
                        isActive ? 'text-white font-bold' : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => navigateTo('wishlist')}
                  className={`w-full text-left py-3.5 px-2 font-display text-lg tracking-[0.16em] uppercase border-b border-white/10 flex items-center justify-between transition-colors ${
                    page === 'wishlist' ? 'text-white font-bold' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <span>WISHLIST</span>
                  <span className="font-mono text-xs bg-white/15 px-2 py-0.5">{wishlist.length}</span>
                </button>
              </nav>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-3 text-xs text-neutral-400">
              <p className="tracking-[0.14em] uppercase text-white/80 font-medium">
                {BRAND_INFO.slogan}
              </p>
              <p>{BRAND_INFO.address}</p>
              <div className="flex gap-4 pt-1">
                <a
                  href={BRAND_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white py-1"
                >
                  WhatsApp
                </a>
                <a
                  href={BRAND_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white py-1"
                >
                  Facebook
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
