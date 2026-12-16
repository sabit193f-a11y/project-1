import { useEffect, useRef, useState } from 'react';
import { Heart, Menu, Moon, Search, ShoppingBag, Sun, X } from 'lucide-react';
import { BRAND_INFO } from '../data/brand';
import { useStore } from '../context/StoreContext';
import { useAnimatedVisibility } from '../hooks/useAnimatedVisibility';
import { AppPage } from '../types';
import { BrandLogo } from './BrandLogo';

const NAV_ITEMS: { label: string; page: AppPage }[] = [
  { label: 'HOME', page: 'home' },
  { label: 'SHOP', page: 'shop' },
  { label: 'COLLECTIONS', page: 'collections' },
  { label: 'ABOUT', page: 'about' },
  { label: 'CONTACT', page: 'contact' },
];

function useBadgePopTick(count: number) {
  const prevCountRef = useRef(count);
  const [popTick, setPopTick] = useState(0);

  useEffect(() => {
    if (prevCountRef.current !== count) {
      prevCountRef.current = count;
      setPopTick((tick) => tick + 1);
    }
  }, [count]);

  return popTick;
}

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
    theme,
    toggleTheme,
  } = useStore();
  const { shouldRender: showMobileMenu, isClosing: isMobileMenuClosing } =
    useAnimatedVisibility(isMobileMenuOpen, 220);
  const wishlistPopTick = useBadgePopTick(wishlist.length);
  const cartPopTick = useBadgePopTick(cartTotals.itemCount);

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
      <header className="sticky top-0 z-40 w-full bg-theme-header backdrop-blur-md text-theme-text border-b border-theme-border transition-colors duration-300">
        {/* Top Slim Announcement Bar */}
        <div className="border-b border-theme-border bg-theme-announcement transition-colors duration-300">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-3 sm:px-6 lg:px-8 h-7 sm:h-8 text-[9.5px] sm:text-[11px] tracking-[0.14em] sm:tracking-[0.18em] uppercase text-theme-text-secondary">
            <span className="truncate">{BRAND_INFO.tagline}</span>
            <span className="hidden md:inline-block shrink-0 font-mono text-[10px] text-theme-muted">
              KISHOREGANJ, BD · BDT (৳)
            </span>
          </div>
        </div>

        {/* Main 3-Zone Navigation Bar — calibrated cleanly across 320px mobile, tablet & desktop */}
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-1 sm:gap-2 md:gap-4 lg:gap-8 px-2 sm:px-6 lg:px-8 h-[52px] sm:h-16">
          {/* Zone 1: Brand Mark */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="text-left shrink-0"
            aria-label="TWINS FASHION Home"
          >
            <BrandLogo tone="auto" variant="compact" />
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
                  className={`relative py-1 md:text-[11px] lg:text-xs font-medium md:tracking-[0.11em] lg:tracking-[0.2em] uppercase whitespace-nowrap shrink-0 transition-colors duration-300 ${
                    isActive
                      ? 'text-theme-text font-semibold'
                      : 'text-theme-muted hover:text-theme-text'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-theme-text transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Right Utility Icons */}
          <div className="flex items-center gap-0 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search products"
              className="group flex h-10 w-7 sm:h-9 sm:w-9 lg:h-10 lg:w-10 items-center justify-center text-theme-text-secondary hover:text-theme-text transition-colors duration-300"
            >
              <Search
                className="h-4 w-4 sm:h-[17px] sm:w-[17px] lg:h-[18px] lg:w-[18px] transition-transform duration-[240ms] ease-out group-hover:scale-[1.15]"
                strokeWidth={1.75}
              />
            </button>

            <button
              type="button"
              onClick={() => navigateTo('wishlist')}
              aria-label={`Open wishlist, ${wishlist.length} saved items`}
              aria-current={page === 'wishlist' ? 'page' : undefined}
              className={`group relative flex h-10 sm:h-9 lg:h-10 px-1 sm:px-1.5 lg:px-2 items-center justify-center gap-0.5 sm:gap-1 transition-colors duration-300 ${
                page === 'wishlist' ? 'text-theme-text' : 'text-theme-text-secondary hover:text-theme-text'
              }`}
            >
              <Heart
                className={`h-4 w-4 sm:h-[17px] sm:w-[17px] lg:h-[18px] lg:w-[18px] shrink-0 transition-transform duration-[240ms] ease-out group-hover:scale-[1.15] ${
                  page === 'wishlist' || wishlist.length > 0 ? 'fill-current' : ''
                }`}
                strokeWidth={1.75}
              />
              <span
                key={`wishlist-${wishlistPopTick}`}
                data-testid="wishlist-badge-count"
                className={`inline-block font-mono text-[10.5px] sm:text-[11px] lg:text-xs leading-none tabular-nums font-medium ${
                  wishlistPopTick > 0 ? 'animate-badge-pop' : ''
                }`}
              >
                {wishlist.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Open shopping bag, ${cartTotals.itemCount} items`}
              className="group relative flex h-10 sm:h-9 lg:h-10 px-1 sm:px-1.5 lg:px-2.5 items-center justify-center gap-0.5 sm:gap-1 lg:gap-1.5 text-theme-text-secondary hover:text-theme-text transition-colors duration-300"
            >
              <ShoppingBag
                className="h-4 w-4 sm:h-[17px] sm:w-[17px] lg:h-[18px] lg:w-[18px] shrink-0 transition-transform duration-[240ms] ease-out group-hover:scale-[1.15]"
                strokeWidth={1.75}
              />
              <span
                key={`cart-${cartPopTick}`}
                data-testid="cart-badge-count"
                className={`inline-block font-mono text-[10.5px] sm:text-[11px] lg:text-xs leading-none tabular-nums font-medium ${
                  cartPopTick > 0 ? 'animate-badge-pop' : ''
                }`}
              >
                {cartTotals.itemCount}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              data-testid="theme-toggle-button"
              aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-pressed={theme === 'dark'}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="group relative flex h-10 w-7 sm:h-9 sm:w-9 lg:h-10 lg:w-10 items-center justify-center text-theme-text-secondary hover:text-theme-text transition-colors duration-300"
            >
              <span className="relative flex h-4 w-4 sm:h-[17px] sm:w-[17px] lg:h-[18px] lg:w-[18px] items-center justify-center transition-transform duration-[240ms] ease-out group-hover:scale-[1.15]">
                <Sun
                  className={`h-4 w-4 sm:h-[17px] sm:w-[17px] lg:h-[18px] lg:w-[18px] absolute transition-all duration-300 ${
                    theme === 'dark'
                      ? 'opacity-100 rotate-0 scale-100'
                      : 'opacity-0 -rotate-90 scale-75 pointer-events-none'
                  }`}
                  strokeWidth={1.75}
                />
                <Moon
                  className={`h-4 w-4 sm:h-[17px] sm:w-[17px] lg:h-[18px] lg:w-[18px] absolute transition-all duration-300 ${
                    theme === 'dark'
                      ? 'opacity-0 rotate-90 scale-75 pointer-events-none'
                      : 'opacity-100 rotate-0 scale-100'
                  }`}
                  strokeWidth={1.75}
                />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open mobile navigation menu"
              aria-expanded={isMobileMenuOpen}
              className="flex md:hidden h-10 w-7 sm:h-9 sm:w-9 items-center justify-center text-theme-text-secondary hover:text-theme-text transition-colors duration-300"
            >
              <Menu className="h-[18px] w-[18px] sm:h-5 sm:w-5" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {showMobileMenu && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className={`fixed inset-0 bg-black/55 dark:bg-black/75 backdrop-blur-xs ${
              isMobileMenuClosing ? 'animate-backdrop-out' : 'animate-backdrop-in'
            }`}
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div
            data-lenis-prevent
            className={`fixed inset-y-0 right-0 w-full max-w-[88vw] sm:max-w-xs bg-theme-surface text-theme-text border-l border-theme-border flex flex-col justify-between p-5 sm:p-6 overflow-y-auto overscroll-contain shadow-2xl transition-colors duration-300 ${
              isMobileMenuClosing ? 'animate-drawer-out' : 'animate-drawer-in'
            }`}
          >
            <div>
              <div className="flex items-center justify-between pb-5 sm:pb-6 border-b border-theme-border">
                <BrandLogo tone="auto" variant="compact" />
                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Close mobile menu"
                  className="h-11 w-11 flex items-center justify-center text-theme-muted hover:text-theme-text transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-6 sm:mt-8 flex flex-col gap-1 sm:gap-2" aria-label="Mobile Menu Links">
                {NAV_ITEMS.map((item) => {
                  const isActive = page === item.page;
                  return (
                    <button
                      key={item.page}
                      type="button"
                      onClick={() =>
                        navigateTo(item.page, item.page === 'shop' ? { category: 'All', searchQuery: '', priceRange: 'all', sortBy: 'featured' } : undefined)
                      }
                      className={`w-full text-left min-h-[48px] py-3.5 px-2 font-display text-base sm:text-lg tracking-[0.16em] uppercase border-b border-theme-border transition-colors duration-300 ${
                        isActive ? 'text-theme-text font-bold' : 'text-theme-muted hover:text-theme-text'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => navigateTo('wishlist')}
                  className={`w-full text-left min-h-[48px] py-3.5 px-2 font-display text-base sm:text-lg tracking-[0.16em] uppercase border-b border-theme-border flex items-center justify-between transition-colors duration-300 ${
                    page === 'wishlist' ? 'text-theme-text font-bold' : 'text-theme-muted hover:text-theme-text'
                  }`}
                >
                  <span>WISHLIST</span>
                  <span className="font-mono text-xs tabular-nums text-theme-text">{wishlist.length}</span>
                </button>
              </nav>
            </div>

            <div className="pt-5 sm:pt-6 border-t border-theme-border space-y-3 text-xs text-theme-muted">
              <p className="tracking-[0.14em] uppercase text-theme-text font-medium">
                {BRAND_INFO.slogan}
              </p>
              <p>{BRAND_INFO.address}</p>
              <div className="flex gap-4 pt-1">
                <a
                  href={BRAND_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-theme-text py-2 min-h-[44px] inline-flex items-center transition-colors"
                >
                  WhatsApp
                </a>
                <a
                  href={BRAND_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-theme-text py-2 min-h-[44px] inline-flex items-center transition-colors"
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
