import { useEffect, useState } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { useAnimatedVisibility } from './hooks/useAnimatedVisibility';
import { useContentProtection } from './hooks/useContentProtection';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { QuickViewModal } from './components/QuickViewModal';
import { SearchModal } from './components/SearchModal';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { WishlistPage } from './pages/WishlistPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

function StorefrontShell() {
  useContentProtection();
  const { page, routeKey, transitionPhase, transitionDirection, toastMessage } = useStore();
  const [renderedToast, setRenderedToast] = useState<string | null>(toastMessage);
  const { shouldRender: showToastEl, isClosing: isToastClosing } = useAnimatedVisibility(
    Boolean(toastMessage),
    200
  );

  useEffect(() => {
    if (toastMessage) {
      setRenderedToast(toastMessage);
    }
  }, [toastMessage]);

  const pageTransitionClass =
    transitionPhase === 'exiting'
      ? transitionDirection === 'back'
        ? 'animate-page-exit-back pointer-events-none'
        : 'animate-page-exit-forward pointer-events-none'
      : transitionPhase === 'entering'
      ? transitionDirection === 'back'
        ? 'animate-page-enter-back'
        : 'animate-page-enter-forward'
      : '';

  const renderPage = () => {
    switch (page) {
      case 'shop':
        return <ShopPage />;
      case 'collections':
        return <CollectionsPage />;
      case 'product':
        return <ProductDetailPage />;
      case 'wishlist':
        return <WishlistPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'home':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-theme-bg text-theme-text transition-colors duration-300">
      <Navbar />

      <main className="flex-1 overflow-x-clip">
        <div key={routeKey} className={pageTransitionClass}>
          {renderPage()}
        </div>
      </main>

      <Footer />

      {/* Interactive Overlays */}
      <CartDrawer />
      <QuickViewModal />
      <SearchModal />

      {/* Subtle Toast Confirmation */}
      {showToastEl && renderedToast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed ${page === 'product' ? 'bottom-[4.75rem]' : 'bottom-4'} left-3 right-3 sm:left-auto sm:bottom-5 sm:right-5 sm:max-w-sm z-50 bg-theme-accent text-theme-accent-fg px-4 sm:px-5 py-3 text-xs font-medium tracking-[0.1em] sm:tracking-[0.12em] uppercase text-center sm:text-left border border-theme-border shadow-xl transition-colors duration-300 ${
            isToastClosing ? 'animate-modal-out' : 'animate-modal-in'
          }`}
        >
          {renderedToast}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <StorefrontShell />
    </StoreProvider>
  );
}
