import { useEffect, useState } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { PreviewSide, Product } from '../types';
import { useStore } from '../context/StoreContext';
import { useAnimatedVisibility } from '../hooks/useAnimatedVisibility';
import { formatBDT, togglePreviewSide } from '../utils/storeLogic';
import { ProductFlipPreview } from './ProductFlipPreview';
import { ProductZoomModal } from './ProductZoomModal';

export function QuickViewModal() {
  const { quickViewProduct, closeQuickView, addToCart, navigateTo, setIsCartOpen } = useStore();
  const [renderedProduct, setRenderedProduct] = useState<Product | null>(quickViewProduct);
  const { shouldRender, isClosing } = useAnimatedVisibility(Boolean(quickViewProduct), 200);
  const [previewSide, setPreviewSide] = useState<PreviewSide>('front');
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (quickViewProduct) {
      setRenderedProduct(quickViewProduct);
      setPreviewSide('front');
      setIsZoomOpen(false);
      setSelectedSize('');
      setSelectedColor(quickViewProduct.colors[0]?.name || 'Standard');
      setQuantity(1);
      setError(null);
    }
  }, [quickViewProduct]);

  useEffect(() => {
    if (!quickViewProduct || isZoomOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeQuickView();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [quickViewProduct, isZoomOpen, closeQuickView]);

  if (!shouldRender || !renderedProduct) return null;

  const activeProduct = quickViewProduct || renderedProduct;

  const handleAdd = () => {
    const res = addToCart(activeProduct, selectedSize, selectedColor, quantity);
    if (!res.ok) {
      setError(res.error || 'Please select a size.');
      return;
    }
    closeQuickView();
    setIsCartOpen(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${activeProduct.name}`}
    >
      <div
        className={`fixed inset-0 bg-black/70 backdrop-blur-xs ${
          isClosing ? 'animate-backdrop-out' : 'animate-backdrop-in'
        }`}
        onClick={closeQuickView}
      />
      <div
        data-lenis-prevent
        className={`relative z-10 w-full max-w-3xl bg-theme-bg text-theme-text border-t sm:border border-theme-border shadow-2xl overflow-hidden max-h-[90dvh] sm:max-h-[90vh] overflow-y-auto overscroll-contain transition-colors duration-300 ${
          isClosing ? 'animate-modal-out' : 'animate-modal-in'
        }`}
      >
        <button
          type="button"
          onClick={closeQuickView}
          aria-label="Close quick view"
          className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 z-20 h-10 w-10 flex items-center justify-center bg-theme-overlay border border-theme-border text-theme-text hover:bg-theme-accent hover:text-theme-accent-fg transition-colors duration-300"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="h-[28dvh] min-h-[176px] sm:h-auto sm:min-h-0 sm:aspect-[4/3] md:aspect-square bg-theme-studio transition-colors duration-300">
            <ProductFlipPreview
              product={activeProduct}
              side={previewSide}
              colorName={selectedColor}
              loading="eager"
              stageClassName="h-full md:h-auto md:aspect-square"
              imageClassName="object-contain md:object-cover"
              onToggleSide={() =>
                setPreviewSide((prev) => togglePreviewSide(prev))
              }
              onOpenZoom={(zoomSide) => {
                setPreviewSide(zoomSide);
                setIsZoomOpen(true);
              }}
            />
          </div>

          <div className="p-4 pb-0 sm:p-8 flex flex-col justify-between bg-theme-surface transition-colors duration-300">
            <div>
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-theme-muted">
                {activeProduct.category}
              </p>
              <div className="mt-1 sm:mt-1.5 flex items-baseline justify-between gap-3 sm:block">
                <h2 className="font-display text-lg sm:text-2xl font-bold text-theme-text leading-tight select-text">
                  {activeProduct.name}
                </h2>
                <div className="shrink-0 sm:hidden font-mono tabular-nums select-text">
                  <span className="text-base font-bold text-theme-text">
                    {formatBDT(activeProduct.price)}
                  </span>
                </div>
              </div>

              <div className="hidden sm:flex mt-3 items-baseline gap-3 font-mono tabular-nums select-text">
                <span className="text-xl font-semibold text-theme-text">
                  {formatBDT(activeProduct.price)}
                </span>
                {activeProduct.originalPrice && (
                  <span className="text-sm text-theme-muted line-through">
                    {formatBDT(activeProduct.originalPrice)}
                  </span>
                )}
              </div>

              <p className="hidden sm:block mt-4 text-sm text-theme-text-secondary leading-relaxed select-text">
                {activeProduct.description}
              </p>

              {/* Color Selector */}
              <div className="mt-3.5 sm:mt-5">
                <span className="block text-xs uppercase tracking-[0.14em] text-theme-muted mb-1.5 sm:mb-2 select-text">
                  Color: <strong className="text-theme-text">{selectedColor}</strong>
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeProduct.colors.map((color) => {
                    const active = selectedColor === color.name;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => setSelectedColor(color.name)}
                        aria-pressed={active}
                        className={`inline-flex items-center gap-2 min-h-[40px] sm:min-h-0 px-3 py-1.5 text-xs border transition-colors duration-300 select-text ${
                          active
                            ? 'border-theme-accent bg-theme-accent text-theme-accent-fg'
                            : 'border-theme-border-strong bg-theme-input text-theme-text hover:border-theme-text'
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 sm:h-3 sm:w-3 rounded-full border border-theme-border-strong"
                          style={{ backgroundColor: color.hex }}
                        />
                        {color.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size Selector */}
              {activeProduct.requiresSize && (
                <div className="mt-4 sm:mt-5">
                  <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                    <span className="text-xs uppercase tracking-[0.14em] text-theme-muted">
                      Select Size <span className="text-theme-danger">*</span>
                    </span>
                    <span className="text-[11px] text-theme-muted select-text">{activeProduct.fit}</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {activeProduct.sizes.map((size) => {
                      const active = selectedSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => {
                            setSelectedSize(size);
                            setError(null);
                          }}
                          aria-pressed={active}
                          className={`h-11 sm:h-10 font-mono text-xs font-medium border transition-colors duration-300 select-text ${
                            active
                              ? 'bg-theme-accent text-theme-accent-fg border-theme-accent'
                              : 'bg-theme-input text-theme-text border-theme-border-strong hover:border-theme-text'
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {error && (
                <p className="mt-2.5 sm:mt-3 text-xs font-medium text-theme-danger animate-section-fade" role="alert">
                  {error}
                </p>
              )}

              {/* Quantity */}
              <div className="mt-4 sm:mt-5 flex items-center justify-between sm:justify-start gap-4">
                <span className="text-xs uppercase tracking-[0.14em] text-theme-muted">
                  Quantity
                </span>
                <div className="inline-flex items-center border border-theme-border-strong">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="h-10 w-10 sm:h-9 sm:w-9 flex items-center justify-center hover:bg-theme-surface-hover transition-colors"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-10 text-center font-mono text-xs tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="h-10 w-10 sm:h-9 sm:w-9 flex items-center justify-center hover:bg-theme-surface-hover transition-colors"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 z-10 -mx-4 px-4 sm:static sm:mx-0 sm:px-0 mt-4 sm:mt-6 pt-3 pb-[max(0.875rem,env(safe-area-inset-bottom))] sm:pt-5 sm:pb-0 border-t border-theme-border bg-theme-surface/96 backdrop-blur-md sm:bg-transparent sm:backdrop-blur-none space-y-2 sm:space-y-2.5">
              <button
                type="button"
                onClick={handleAdd}
                className="w-full h-12 sm:h-11 px-4 bg-theme-accent text-theme-accent-fg text-[11px] sm:text-xs font-semibold tracking-[0.12em] sm:tracking-[0.18em] uppercase flex items-center justify-center gap-2 hover:bg-theme-accent-hover transition-colors duration-300"
              >
                <ShoppingBag className="h-4 w-4 shrink-0" />
                ADD TO BAG — {formatBDT(activeProduct.price * quantity)}
              </button>
              <button
                type="button"
                onClick={() =>
                  navigateTo('product', { productSlug: activeProduct.slug })
                }
                className="w-full h-10 px-4 border border-theme-border-strong text-theme-text text-[11px] sm:text-xs font-medium tracking-[0.14em] sm:tracking-[0.16em] uppercase flex items-center justify-center gap-2 hover:bg-theme-surface-hover transition-colors duration-300"
              >
                VIEW FULL DETAILS
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <ProductZoomModal
        isOpen={isZoomOpen}
        product={activeProduct}
        side={previewSide}
        colorName={selectedColor}
        onChangeSide={(nextSide) => setPreviewSide(nextSide)}
        onClose={() => setIsZoomOpen(false)}
      />
    </div>
  );
}
