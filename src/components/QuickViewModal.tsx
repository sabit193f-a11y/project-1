import { useEffect, useState } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { PreviewSide } from '../types';
import { useStore } from '../context/StoreContext';
import { formatBDT, togglePreviewSide } from '../utils/storeLogic';
import { ProductFlipPreview } from './ProductFlipPreview';
import { ProductZoomModal } from './ProductZoomModal';

export function QuickViewModal() {
  const { quickViewProduct, closeQuickView, addToCart, navigateTo, setIsCartOpen } = useStore();
  const [previewSide, setPreviewSide] = useState<PreviewSide>('front');
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (quickViewProduct) {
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

  if (!quickViewProduct) return null;

  const handleAdd = () => {
    const res = addToCart(quickViewProduct, selectedSize, selectedColor, quantity);
    if (!res.ok) {
      setError(res.error || 'Please select a size.');
      return;
    }
    closeQuickView();
    setIsCartOpen(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${quickViewProduct.name}`}
    >
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-xs"
        onClick={closeQuickView}
      />
      <div className="relative z-10 w-full max-w-3xl bg-[#F5F4F1] text-[#080808] border border-black/15 shadow-2xl overflow-hidden animate-modal-in max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={closeQuickView}
          aria-label="Close quick view"
          className="absolute top-3 right-3 z-20 h-10 w-10 flex items-center justify-center bg-white/95 border border-black/10 text-[#080808] hover:bg-[#080808] hover:text-white transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="aspect-square bg-[#ECEAE4]">
            <ProductFlipPreview
              product={quickViewProduct}
              side={previewSide}
              colorName={selectedColor}
              loading="eager"
              onToggleSide={() =>
                setPreviewSide((prev) => togglePreviewSide(prev))
              }
              onOpenZoom={(zoomSide) => {
                setPreviewSide(zoomSide);
                setIsZoomOpen(true);
              }}
            />
          </div>

          <div className="p-6 sm:p-8 flex flex-col justify-between bg-white">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#777777]">
                {quickViewProduct.category}
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-[#080808] leading-tight">
                {quickViewProduct.name}
              </h2>

              <div className="mt-3 flex items-baseline gap-3 font-mono tabular-nums">
                <span className="text-xl font-semibold text-[#080808]">
                  {formatBDT(quickViewProduct.price)}
                </span>
                {quickViewProduct.originalPrice && (
                  <span className="text-sm text-[#777777] line-through">
                    {formatBDT(quickViewProduct.originalPrice)}
                  </span>
                )}
              </div>

              <p className="mt-4 text-sm text-neutral-600 leading-relaxed">
                {quickViewProduct.description}
              </p>

              {/* Color Selector */}
              <div className="mt-5">
                <span className="block text-xs uppercase tracking-[0.14em] text-[#777777] mb-2">
                  Color: <strong className="text-[#080808]">{selectedColor}</strong>
                </span>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.colors.map((color) => {
                    const active = selectedColor === color.name;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => setSelectedColor(color.name)}
                        aria-pressed={active}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs border transition-colors ${
                          active
                            ? 'border-[#080808] bg-[#080808] text-white'
                            : 'border-black/15 bg-white text-[#080808] hover:border-[#080808]'
                        }`}
                      >
                        <span
                          className="h-3 w-3 rounded-full border border-black/20"
                          style={{ backgroundColor: color.hex }}
                        />
                        {color.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size Selector */}
              {quickViewProduct.requiresSize && (
                <div className="mt-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs uppercase tracking-[0.14em] text-[#777777]">
                      Select Size <span className="text-red-700">*</span>
                    </span>
                    <span className="text-[11px] text-[#777777]">{quickViewProduct.fit}</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {quickViewProduct.sizes.map((size) => {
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
                          className={`h-10 font-mono text-xs font-medium border transition-colors ${
                            active
                              ? 'bg-[#080808] text-white border-[#080808]'
                              : 'bg-white text-[#080808] border-black/15 hover:border-[#080808]'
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
                <p className="mt-3 text-xs font-medium text-red-700" role="alert">
                  {error}
                </p>
              )}

              {/* Quantity */}
              <div className="mt-5 flex items-center gap-4">
                <span className="text-xs uppercase tracking-[0.14em] text-[#777777]">
                  Quantity
                </span>
                <div className="inline-flex items-center border border-black/15">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="h-9 w-9 flex items-center justify-center hover:bg-neutral-100"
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
                    className="h-9 w-9 flex items-center justify-center hover:bg-neutral-100"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-black/10 space-y-2.5">
              <button
                type="button"
                onClick={handleAdd}
                className="w-full h-11 bg-[#080808] text-white text-xs font-semibold tracking-[0.18em] uppercase flex items-center justify-center gap-2 hover:bg-neutral-800 transition-colors"
              >
                <ShoppingBag className="h-4 w-4" />
                ADD TO BAG — {formatBDT(quickViewProduct.price * quantity)}
              </button>
              <button
                type="button"
                onClick={() =>
                  navigateTo('product', { productSlug: quickViewProduct.slug })
                }
                className="w-full h-10 border border-black/20 text-[#080808] text-xs font-medium tracking-[0.16em] uppercase flex items-center justify-center gap-2 hover:bg-[#F5F4F1] transition-colors"
              >
                VIEW FULL DETAILS
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <ProductZoomModal
        isOpen={isZoomOpen}
        product={quickViewProduct}
        side={previewSide}
        colorName={selectedColor}
        onChangeSide={(nextSide) => setPreviewSide(nextSide)}
        onClose={() => setIsZoomOpen(false)}
      />
    </div>
  );
}
