import { useEffect } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useAnimatedVisibility } from '../hooks/useAnimatedVisibility';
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
  const { shouldRender, isClosing } = useAnimatedVisibility(isCartOpen, 220);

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

  if (!shouldRender) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div
        className={`fixed inset-0 bg-black/65 backdrop-blur-xs ${
          isClosing ? 'animate-backdrop-out' : 'animate-backdrop-in'
        }`}
        onClick={() => setIsCartOpen(false)}
      />

      <aside
        className={`relative z-10 w-full max-w-[92vw] sm:max-w-md bg-theme-surface text-theme-text h-full flex flex-col border-l border-theme-border shadow-2xl transition-colors duration-300 ${
          isClosing ? 'animate-drawer-out' : 'animate-drawer-in'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 sm:py-5 border-b border-theme-border transition-colors duration-300">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5" strokeWidth={1.75} />
            <h2 className="font-display text-sm sm:text-base font-bold tracking-[0.14em] uppercase">
              Shopping Bag ({cartTotals.itemCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close shopping bag"
            className="h-11 w-11 sm:h-10 sm:w-10 flex items-center justify-center text-theme-muted hover:text-theme-text transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart Items or Empty State */}
        <div
          data-lenis-prevent
          className="flex-1 overflow-y-auto overscroll-contain px-4 sm:px-6 py-4 sm:py-5"
        >
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-10 sm:py-12">
              <div className="h-16 w-16 bg-theme-surface-alt flex items-center justify-center mb-4 transition-colors duration-300">
                <ShoppingBag className="h-7 w-7 text-theme-muted" strokeWidth={1.5} />
              </div>
              <p className="font-display text-lg font-semibold text-theme-text">
                Your bag is empty
              </p>
              <p className="mt-1.5 text-sm text-theme-muted max-w-xs">
                Explore our latest streetwear tees, tailored shirts, and seasonal essentials.
              </p>
              <button
                type="button"
                onClick={() => navigateTo('shop', { category: 'All' })}
                className="mt-6 h-11 px-7 bg-theme-accent text-theme-accent-fg text-xs font-semibold tracking-[0.18em] uppercase hover:bg-theme-accent-hover transition-colors duration-300"
              >
                CONTINUE SHOPPING
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-theme-border">
              {cart.map((item) => (
                <li key={item.key} className="py-3.5 sm:py-4 flex gap-3 sm:gap-4">
                  <button
                    type="button"
                    onClick={() => navigateTo('product', { productSlug: item.slug })}
                    className="h-20 w-20 sm:h-24 sm:w-20 shrink-0 bg-theme-studio overflow-hidden"
                    aria-label={`View ${item.name}`}
                  >
                    <ProductVisual
                      src={item.image}
                      alt={item.name}
                      title={item.name}
                      variant={item.visualVariant}
                      colorName={item.color}
                    />
                  </button>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 select-text">
                        <button
                          type="button"
                          onClick={() => {
                            if (typeof window !== 'undefined' && window.getSelection()?.toString().trim()) {
                              return;
                            }
                            navigateTo('product', { productSlug: item.slug });
                          }}
                          className="font-display text-sm font-semibold text-theme-text text-left hover:underline leading-snug line-clamp-2 select-text"
                        >
                          {item.name}
                        </button>
                        <p className="mt-1 text-xs text-theme-muted">
                          Size: <strong className="text-theme-text">{item.size}</strong> ·{' '}
                          {item.color}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        aria-label={`Remove ${item.name} (${item.size}) from bag`}
                        className="h-10 w-10 sm:h-8 sm:w-8 flex items-center justify-center text-theme-muted hover:text-theme-danger transition-colors shrink-0"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-theme-border-strong">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, -1)}
                          aria-label={`Decrease quantity for ${item.name}`}
                          className="h-10 w-10 sm:h-8 sm:w-8 flex items-center justify-center hover:bg-theme-surface-hover transition-colors"
                        >
                          <Minus className="h-3.5 w-3.5 sm:h-3 sm:w-3" />
                        </button>
                        <span className="w-8 text-center font-mono text-xs tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, 1)}
                          aria-label={`Increase quantity for ${item.name}`}
                          className="h-10 w-10 sm:h-8 sm:w-8 flex items-center justify-center hover:bg-theme-surface-hover transition-colors"
                        >
                          <Plus className="h-3.5 w-3.5 sm:h-3 sm:w-3" />
                        </button>
                      </div>

                      <span className="font-mono text-sm font-semibold text-theme-text tabular-nums select-text">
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
          <div className="border-t border-theme-border bg-theme-surface-alt px-4 sm:px-6 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:py-5 space-y-3.5 sm:space-y-4 transition-colors duration-300">
            <div className="space-y-1.5 text-sm select-text">
              <div className="flex items-center justify-between text-theme-muted">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums text-theme-text">
                  {formatBDT(cartTotals.subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-base font-semibold text-theme-text pt-1.5 border-t border-theme-border">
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
                className="w-full h-12 bg-theme-accent text-theme-accent-fg text-xs font-semibold tracking-[0.18em] uppercase flex items-center justify-center gap-2 hover:bg-theme-accent-hover transition-colors duration-300"
              >
                PROCEED TO CHECKOUT
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigateTo('shop', { category: 'All' })}
                className="w-full h-11 sm:h-10 border border-theme-border-strong bg-theme-surface text-theme-text text-xs font-medium tracking-[0.16em] uppercase hover:bg-theme-surface-hover transition-colors duration-300"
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
