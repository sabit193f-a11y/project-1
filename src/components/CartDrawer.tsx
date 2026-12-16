import { useEffect } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatBDT } from '../utils/storeLogic';
import { ProductVisual } from './ProductVisual';

export function CartDrawer() {
  const {
    cart,
    cartTotals,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    navigateTo,
  } = useStore();

  useEffect(() => {
    if (!isCartOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsCartOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    function handleKey(ev: KeyboardEvent) {
      onKey(ev);
    }
    return () => window.removeEventListener('keydown', handleKey);
  }, [isCartOpen, setIsCartOpen]);

  if (!isCartOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div
        className="fixed inset-0 bg-black/65 backdrop-blur-xs"
        onClick={() => setIsCartOpen(false)}
      />

      <aside className="relative z-10 w-full max-w-md bg-white text-[#080808] h-full flex flex-col border-l border-black/15 shadow-2xl animate-drawer-in">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-black/10">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5" strokeWidth={1.75} />
            <h2 className="font-display text-base font-bold tracking-[0.14em] uppercase">
              Shopping Bag ({cartTotals.itemCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close shopping bag"
            className="h-10 w-10 flex items-center justify-center text-[#777777] hover:text-[#080808] transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart Items or Empty State */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="h-16 w-16 bg-[#F5F4F1] flex items-center justify-center mb-4">
                <ShoppingBag className="h-7 w-7 text-[#777777]" strokeWidth={1.5} />
              </div>
              <p className="font-display text-lg font-semibold text-[#080808]">
                Your bag is empty
              </p>
              <p className="mt-1.5 text-sm text-[#777777] max-w-xs">
                Explore our latest streetwear tees, tailored shirts, and seasonal essentials.
              </p>
              <button
                type="button"
                onClick={() => navigateTo('shop', { category: 'All' })}
                className="mt-6 h-11 px-7 bg-[#080808] text-white text-xs font-semibold tracking-[0.18em] uppercase hover:bg-neutral-800 transition-colors"
              >
                CONTINUE SHOPPING
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-black/10">
              {cart.map((item) => (
                <li key={item.key} className="py-4 flex gap-4">
                  <button
                    type="button"
                    onClick={() => navigateTo('product', { productSlug: item.slug })}
                    className="h-24 w-20 shrink-0 bg-[#ECEAE4] overflow-hidden"
                    aria-label={`View ${item.name}`}
                  >
                    <ProductVisual
                      src={item.image}
                      alt={item.name}
                      title={item.name}
                      variant={item.visualVariant}
                    />
                  </button>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <button
                          type="button"
                          onClick={() => navigateTo('product', { productSlug: item.slug })}
                          className="font-display text-sm font-semibold text-[#080808] text-left hover:underline leading-snug"
                        >
                          {item.name}
                        </button>
                        <p className="mt-1 text-xs text-[#777777]">
                          Size: <strong className="text-[#080808]">{item.size}</strong> ·{' '}
                          {item.color}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        aria-label={`Remove ${item.name} (${item.size}) from bag`}
                        className="h-8 w-8 flex items-center justify-center text-[#777777] hover:text-red-700 transition-colors shrink-0"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-black/15">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, -1)}
                          aria-label={`Decrease quantity for ${item.name}`}
                          className="h-8 w-8 flex items-center justify-center hover:bg-[#F5F4F1]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center font-mono text-xs tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, 1)}
                          aria-label={`Increase quantity for ${item.name}`}
                          className="h-8 w-8 flex items-center justify-center hover:bg-[#F5F4F1]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="font-mono text-sm font-semibold text-[#080808] tabular-nums">
                        {formatBDT(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Totals & Checkout CTA */}
        {cart.length > 0 && (
          <div className="border-t border-black/10 bg-[#F5F4F1] px-6 py-5 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between text-[#777777]">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums text-[#080808]">
                  {formatBDT(cartTotals.subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-base font-semibold text-[#080808] pt-1.5 border-t border-black/10">
                <span>Total</span>
                <span className="font-mono tabular-nums">
                  {formatBDT(cartTotals.total)}
                </span>
              </div>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => navigateTo('checkout')}
                className="w-full h-12 bg-[#080808] text-white text-xs font-semibold tracking-[0.18em] uppercase flex items-center justify-center gap-2 hover:bg-neutral-800 transition-colors"
              >
                PROCEED TO CHECKOUT
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigateTo('shop', { category: 'All' })}
                className="w-full h-10 border border-black/20 bg-white text-[#080808] text-xs font-medium tracking-[0.16em] uppercase hover:bg-neutral-100 transition-colors"
              >
                CONTINUE SHOPPING
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
