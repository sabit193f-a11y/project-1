import { ArrowRight, Heart, Trash2 } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export function WishlistPage() {
  const { wishlist, clearWishlist, navigateTo } = useStore();

  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="bg-[#F5F4F1] text-[#080808] min-h-[75vh]">
      {/* Banner */}
      <section className="bg-[#080808] text-white border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-neutral-400">
              TWINS FASHION / SAVED PIECES
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight">
              Your Wishlist
            </h1>
            <p className="mt-2 text-sm text-neutral-400 max-w-xl">
              Review your saved streetwear favorites, pick your size, and move pieces straight to your bag.
            </p>
          </div>

          {savedProducts.length > 0 && (
            <button
              type="button"
              onClick={clearWishlist}
              className="h-10 px-4 border border-white/25 text-xs font-semibold tracking-[0.16em] uppercase inline-flex items-center gap-2 text-neutral-200 hover:bg-white hover:text-[#080808] transition-colors self-start sm:self-auto"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear Wishlist
            </button>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {savedProducts.length === 0 ? (
          <div className="bg-white border border-black/10 p-12 text-center max-w-lg mx-auto my-6">
            <div className="mx-auto h-14 w-14 bg-[#F5F4F1] flex items-center justify-center mb-4">
              <Heart className="h-6 w-6 text-[#777777]" strokeWidth={1.5} />
            </div>
            <h2 className="font-display text-xl font-bold uppercase text-[#080808]">
              No Saved Items Yet
            </h2>
            <p className="mt-2 text-sm text-[#777777]">
              Tap the heart icon on any TWINS FASHION piece to keep track of your favorite styles here.
            </p>
            <button
              type="button"
              onClick={() => navigateTo('shop', { category: 'All' })}
              className="mt-6 h-11 px-8 bg-[#080808] text-white text-xs font-semibold tracking-[0.18em] uppercase inline-flex items-center gap-2 hover:bg-neutral-800 transition-colors"
            >
              EXPLORE SHOP
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-[#777777]">
                <span className="font-mono font-semibold text-[#080808] tabular-nums">
                  {savedProducts.length}
                </span>{' '}
                {savedProducts.length === 1 ? 'saved piece' : 'saved pieces'}
              </p>
              <button
                type="button"
                onClick={() => navigateTo('shop', { category: 'All' })}
                className="text-xs font-semibold tracking-[0.16em] uppercase text-[#080808] hover:underline inline-flex items-center gap-1.5"
              >
                Continue Shopping
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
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
