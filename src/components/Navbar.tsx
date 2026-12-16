import { useEffect } from 'react';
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
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-8 text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-theme-text-secondary">
            <span className="truncate">{BRAND_INFO.tagline}</span>
            <span className="hidden md:inline-block shrink-0 font-mono text-[10px] text-theme-muted">
              KISHOREGANJ, BD · BDT (৳)
            </span>
          </div>
        </div>

        {/* Main 3-Zone Navigation Bar — calibrated cleanly across mobile, 768px tablet & desktop */}
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 md:gap-4 lg:gap-8 px-3 sm:px-6 lg:px-8 h-14 sm:h-16">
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
          <div className="flex items-center gap-0.5 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search products"
              className="flex h-8 w-8 sm:h-9 sm:w-9 lg:h-10 lg:w-10 items-center justify-center text-theme-text-secondary hover:text-theme-text transition-colors duration-300"
            >
              <Search className="h-[17px] w-[17px] lg:h-[18px] lg:w-[18px]" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={() => navigateTo('wishlist')}
              aria-label={`Open wishlist, ${wishlist.length} saved items`}
              aria-current={page === 'wishlist' ? 'page' : undefined}
              className={`relative flex h-8 sm:h-9 lg:h-10 px-1 sm:px-1.5 lg:px-2 items-center justify-center gap-1 transition-colors duration-300 ${
                page === 'wishlist' ? 'text-theme-text' : 'text-theme-text-secondary hover:text-theme-text'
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
                className="font-mono text-[10px] lg:text-[11px] tabular-nums bg-theme-badge-muted text-theme-text font-semibold min-w-[17px] h-[17px] px-1 flex items-center justify-center transition-colors duration-300"
              >
                {wishlist.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Open shopping bag, ${cartTotals.itemCount} items`}
              className="relative flex h-8 sm:h-9 lg:h-10 px-1 sm:px-1.5 lg:px-2.5 items-center justify-center gap-1 lg:gap-1.5 text-theme-text-secondary hover:text-theme-text transition-colors duration-300"
            >
              <ShoppingBag className="h-[17px] w-[17px] lg:h-[18px] lg:w-[18px]" strokeWidth={1.75} />
              <span
                data-testid="cart-badge-count"
                className="font-mono text-[10px] lg:text-[11px] tabular-nums bg-theme-accent text-theme-accent-fg font-semibold min-w-[17px] h-[17px] lg:min-w-[18px] lg:h-[18px] px-1 flex items-center justify-center transition-colors duration-300"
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
              className="relative flex h-8 w-8 sm:h-9 sm:w-9 lg:h-10 lg:w-10 items-center justify-center text-theme-text-secondary hover:text-theme-text transition-colors duration-300"
            >
              <Sun
                className={`h-[17px] w-[17px] lg:h-[18px] lg:w-[18px] absolute transition-all duration-300 ${
                  theme === 'dark'
                    ? 'opacity-100 rotate-0 scale-100'
                    : 'opacity-0 -rotate-90 scale-75 pointer-events-none'
                }`}
                strokeWidth={1.75}
              />
              <Moon
                className={`h-[17px] w-[17px] lg:h-[18px] lg:w-[18px] absolute transition-all duration-300 ${
                  theme === 'dark'
                    ? 'opacity-0 rotate-90 scale-75 pointer-events-none'
                    : 'opacity-100 rotate-0 scale-100'
                }`}
                strokeWidth={1.75}
              />
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open mobile navigation menu"
              aria-expanded={isMobileMenuOpen}
              className="flex md:hidden h-8 w-8 sm:h-9 sm:w-9 items-center justify-center text-theme-text-secondary hover:text-theme-text transition-colors duration-300"
            >
              <Menu className="h-5 w-5" strokeWidth={1.75} />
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
            className={`fixed inset-y-0 right-0 w-full max-w-xs bg-theme-surface text-theme-text border-l border-theme-border flex flex-col justify-between p-6 shadow-2xl transition-colors duration-300 ${
              isMobileMenuClosing ? 'animate-drawer-out' : 'animate-drawer-in'
            }`}
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-theme-border">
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
                      className={`w-full text-left py-3.5 px-2 font-display text-lg tracking-[0.16em] uppercase border-b border-theme-border transition-colors duration-300 ${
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
                  className={`w-full text-left py-3.5 px-2 font-display text-lg tracking-[0.16em] uppercase border-b border-theme-border flex items-center justify-between transition-colors duration-300 ${
                    page === 'wishlist' ? 'text-theme-text font-bold' : 'text-theme-muted hover:text-theme-text'
                  }`}
                >
                  <span>WISHLIST</span>
                  <span className="font-mono text-xs bg-theme-badge-muted text-theme-text px-2 py-0.5">{wishlist.length}</span>
                </button>
              </nav>
            </div>

            <div className="pt-6 border-t border-theme-border space-y-3 text-xs text-theme-muted">
              <p className="tracking-[0.14em] uppercase text-theme-text font-medium">
                {BRAND_INFO.slogan}
              </p>
              <p>{BRAND_INFO.address}</p>
              <div className="flex gap-4 pt-1">
                <a
                  href={BRAND_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-theme-text py-1 transition-colors"
                >
                  WhatsApp
                </a>
                <a
                  href={BRAND_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-theme-text py-1 transition-colors"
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
