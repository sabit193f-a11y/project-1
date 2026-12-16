import { ArrowRight, Heart, Trash2 } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export function WishlistPage() {
  const { wishlist, clearWishlist, navigateTo } = useStore();

  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="bg-theme-bg text-theme-text min-h-[75vh] transition-colors duration-300">
      {/* Banner */}
      <section className="bg-theme-banner text-theme-text border-b border-theme-border transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-8 sm:py-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.24em] text-theme-muted">
              TWINS FASHION / SAVED PIECES
            </p>
            <h1 className="mt-1.5 sm:mt-2 font-display text-2xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-theme-text">
              Your Wishlist
            </h1>
            <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-theme-muted max-w-xl">
              Review your saved streetwear favorites, pick your size, and move pieces straight to your bag.
            </p>
          </div>

          {savedProducts.length > 0 && (
            <button
              type="button"
              onClick={clearWishlist}
              className="h-10 px-4 border border-theme-border-strong text-xs font-semibold tracking-[0.16em] uppercase inline-flex items-center gap-2 text-theme-text hover:bg-theme-accent hover:text-theme-accent-fg transition-colors duration-300 self-start sm:self-auto"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear Wishlist
            </button>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-7 sm:py-14">
        {savedProducts.length === 0 ? (
          <div className="bg-theme-surface border border-theme-border p-6 sm:p-12 text-center max-w-lg mx-auto my-3 sm:my-6 animate-section-fade transition-colors duration-300">
            <div className="mx-auto h-14 w-14 bg-theme-surface-alt flex items-center justify-center mb-4 transition-colors duration-300">
              <Heart className="h-6 w-6 text-theme-muted" strokeWidth={1.5} />
            </div>
            <h2 className="font-display text-lg sm:text-xl font-bold uppercase text-theme-text">
              No Saved Items Yet
            </h2>
            <p className="mt-2 text-sm text-theme-muted">
              Tap the heart icon on any TWINS FASHION piece to keep track of your favorite styles here.
            </p>
            <button
              type="button"
              onClick={() => navigateTo('shop', { category: 'All' })}
              className="mt-6 w-full sm:w-auto justify-center h-11 px-8 bg-theme-accent text-theme-accent-fg text-xs font-semibold tracking-[0.18em] uppercase inline-flex items-center gap-2 hover:bg-theme-accent-hover transition-colors duration-300"
            >
              EXPLORE SHOP
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <>
            <div className="mb-5 sm:mb-6 flex items-center justify-between gap-2 flex-wrap">
              <p className="text-xs sm:text-sm text-theme-muted">
                <span className="font-mono font-semibold text-theme-text tabular-nums">
                  {savedProducts.length}
                </span>{' '}
                {savedProducts.length === 1 ? 'saved piece' : 'saved pieces'}
              </p>
              <button
                type="button"
                onClick={() => navigateTo('shop', { category: 'All' })}
                className="text-xs font-semibold tracking-[0.16em] uppercase text-theme-text hover:underline inline-flex items-center gap-1.5 py-1 sm:py-0"
              >
                Continue Shopping
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
              {savedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
