import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Heart, Minus, Plus, ShoppingBag, ZoomIn } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { PreviewSide } from '../types';
import { useStore } from '../context/StoreContext';
import {
  formatBDT,
  getProductSideImage,
  hasProductBackView,
  togglePreviewSide,
} from '../utils/storeLogic';
import { ProductCard } from '../components/ProductCard';
import { ProductFlipPreview } from '../components/ProductFlipPreview';
import { ProductVisual } from '../components/ProductVisual';
import { ProductZoomModal } from '../components/ProductZoomModal';

export function ProductDetailPage() {
  const {
    productSlug,
    navigateTo,
    addToCart,
    setIsCartOpen,
    toggleWishlist,
    isWishlisted,
  } = useStore();

  const product = useMemo(
    () => PRODUCTS.find((p) => p.slug === productSlug) || PRODUCTS[0],
    [productSlug]
  );

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [previewSide, setPreviewSide] = useState<PreviewSide>('front');
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || 'Standard');
  const [quantity, setQuantity] = useState(1);
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    setActiveImageIndex(0);
    setPreviewSide('front');
    setIsZoomOpen(false);
    setSelectedSize('');
    setSelectedColor(product.colors[0]?.name || 'Standard');
    setQuantity(1);
    setValidationError(null);
  }, [product]);

  const relatedProducts = useMemo(() => {
    return PRODUCTS.filter(
      (p) => p.id !== product.id && (p.category === product.category || p.featured)
    ).slice(0, 4);
  }, [product]);

  const wishlisted = isWishlisted(product.id);
  const backAvailable = hasProductBackView(product, selectedColor);
  const frontSrc = getProductSideImage(product, 'front', selectedColor) || product.image;
  const backSrc = getProductSideImage(product, 'back', selectedColor);
  const extraEditorialShots = product.gallery.slice(1);
  const gallery = product.gallery.length > 0 ? product.gallery : [frontSrc];
  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null;

  const handleAddToCart = () => {
    const res = addToCart(product, selectedSize, selectedColor, quantity);
    if (!res.ok) {
      setValidationError(res.error || 'Please select a size.');
      return;
    }
    setValidationError(null);
    setIsCartOpen(true);
  };

  const handleBuyNow = () => {
    const res = addToCart(product, selectedSize, selectedColor, quantity);
    if (!res.ok) {
      setValidationError(res.error || 'Please select a size before continuing.');
      return;
    }
    setValidationError(null);
    navigateTo('checkout');
  };

  return (
    <div className="bg-[#F5F4F1] text-[#080808]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Breadcrumb */}
        <div className="mb-6 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigateTo('shop', { category: product.category })}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#777777] hover:text-[#080808] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to {product.category}
          </button>

          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#777777]">
            {product.category}
          </span>
        </div>

        {/* Main Split Layout: Gallery Left, Contiguous Purchase Module Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Gallery */}
          <div className="lg:col-span-7 space-y-3">
            <div className="aspect-square w-full bg-[#ECEAE4] border border-black/8 overflow-hidden relative">
              {activeImageIndex === 0 ? (
                <ProductFlipPreview
                  product={product}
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
              ) : (
                <div className="relative w-full h-full">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveImageIndex(0);
                      setPreviewSide('front');
                    }}
                    aria-label={`Return to interactive front and back preview for ${product.name}`}
                    className="relative block w-full h-full cursor-pointer text-left"
                  >
                    <ProductVisual
                      src={gallery[activeImageIndex] || frontSrc}
                      alt={`${product.name} editorial look ${activeImageIndex}`}
                      title={product.name}
                      variant="photo"
                      loading="eager"
                      disableHoverZoom
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-3 right-3 bg-[#080808]/85 text-white border border-white/15 px-2.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase"
                    >
                      CLICK FOR FRONT / BACK VIEW
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsZoomOpen(true)}
                    aria-label={`Zoom editorial image of ${product.name}`}
                    className="absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 bg-white/95 text-[#080808] border border-black/15 px-2.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase hover:bg-[#080808] hover:text-white transition-colors shadow-xs"
                  >
                    <ZoomIn className="h-3.5 w-3.5" strokeWidth={2} />
                    ZOOM
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-4 gap-3">
              <button
                type="button"
                onClick={() => {
                  setActiveImageIndex(0);
                  setPreviewSide('front');
                }}
                aria-label={`Show front view of ${product.name}`}
                aria-pressed={activeImageIndex === 0 && previewSide === 'front'}
                className={`relative aspect-square bg-[#ECEAE4] overflow-hidden border transition-colors ${
                  activeImageIndex === 0 && previewSide === 'front'
                    ? 'border-[#080808] ring-1 ring-[#080808]'
                    : 'border-black/10 opacity-75 hover:opacity-100'
                }`}
              >
                <ProductVisual
                  src={frontSrc}
                  alt={`${product.name} front thumbnail`}
                  title={product.name}
                  variant={product.visualVariant}
                  side="front"
                  colorName={selectedColor}
                  loading="eager"
                  disableHoverZoom
                />
                <span className="pointer-events-none absolute bottom-1.5 left-1.5 bg-white/90 text-[#080808] px-1.5 py-0.5 font-mono text-[9px] font-semibold tracking-[0.12em] uppercase">
                  FRONT
                </span>
              </button>

              {backAvailable && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveImageIndex(0);
                    setPreviewSide('back');
                  }}
                  aria-label={`Show back view of ${product.name}`}
                  aria-pressed={activeImageIndex === 0 && previewSide === 'back'}
                  className={`relative aspect-square bg-[#ECEAE4] overflow-hidden border transition-colors ${
                    activeImageIndex === 0 && previewSide === 'back'
                      ? 'border-[#080808] ring-1 ring-[#080808]'
                      : 'border-black/10 opacity-75 hover:opacity-100'
                  }`}
                >
                  <ProductVisual
                    src={backSrc || ''}
                    alt={`${product.name} back thumbnail`}
                    title={product.name}
                    variant={product.visualVariant}
                    side="back"
                    colorName={selectedColor}
                    loading="eager"
                    disableHoverZoom
                  />
                  <span className="pointer-events-none absolute bottom-1.5 left-1.5 bg-white/90 text-[#080808] px-1.5 py-0.5 font-mono text-[9px] font-semibold tracking-[0.12em] uppercase">
                    BACK
                  </span>
                </button>
              )}

              {extraEditorialShots.map((imgSrc, idx) => {
                const galleryIdx = idx + 1;
                return (
                  <button
                    key={`${imgSrc}-${galleryIdx}`}
                    type="button"
                    onClick={() => setActiveImageIndex(galleryIdx)}
                    aria-label={`Show editorial image ${galleryIdx} of ${product.name}`}
                    aria-pressed={activeImageIndex === galleryIdx}
                    className={`aspect-square bg-[#ECEAE4] overflow-hidden border transition-colors ${
                      activeImageIndex === galleryIdx
                        ? 'border-[#080808] ring-1 ring-[#080808]'
                        : 'border-black/10 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <ProductVisual
                      src={imgSrc}
                      alt={`${product.name} thumbnail ${galleryIdx + 1}`}
                      title={product.name}
                      variant="photo"
                      disableHoverZoom
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Purchase Module */}
          <div className="lg:col-span-5 bg-white border border-black/10 p-6 sm:p-8 lg:sticky lg:top-28">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#777777]">
                  TWINS FASHION · {product.category}
                </p>
                <h1 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#080808] leading-tight">
                  {product.name}
                </h1>
              </div>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                className={`h-10 w-10 shrink-0 flex items-center justify-center border transition-colors ${
                  wishlisted
                    ? 'bg-[#080808] text-white border-[#080808]'
                    : 'border-black/15 text-[#080808] hover:border-[#080808]'
                }`}
              >
                <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Price */}
            <div className="mt-4 flex items-baseline gap-3 font-mono tabular-nums">
              <span className="text-2xl font-bold text-[#080808]">
                {formatBDT(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <>
                  <span className="text-sm text-[#777777] line-through">
                    {formatBDT(product.originalPrice)}
                  </span>
                  {discountPercent && (
                    <span className="text-xs font-semibold text-[#080808]">
                      Save {discountPercent}%
                    </span>
                  )}
                </>
              )}
            </div>

            <p className="mt-5 text-sm text-neutral-600 leading-relaxed">
              {product.description}
            </p>

            {/* Fabric & Fit specs */}
            <div className="mt-5 pt-5 border-t border-black/8 grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="block uppercase tracking-[0.14em] text-[#777777]">
                  Fabric
                </span>
                <span className="mt-1 block font-medium text-[#080808]">
                  {product.fabric}
                </span>
              </div>
              <div>
                <span className="block uppercase tracking-[0.14em] text-[#777777]">
                  Fit
                </span>
                <span className="mt-1 block font-medium text-[#080808]">
                  {product.fit}
                </span>
              </div>
            </div>

            {/* Color Selector */}
            <div className="mt-6 pt-5 border-t border-black/8">
              <span className="block text-xs uppercase tracking-[0.16em] text-[#777777] mb-2.5">
                Color: <strong className="text-[#080808]">{selectedColor}</strong>
              </span>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => {
                  const active = selectedColor === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => {
                        setSelectedColor(color.name);
                        setActiveImageIndex(0);
                      }}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium border transition-colors ${
                        active
                          ? 'bg-[#080808] text-white border-[#080808]'
                          : 'bg-white text-[#080808] border-black/15 hover:border-[#080808]'
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-black/25"
                        style={{ backgroundColor: color.hex }}
                      />
                      {color.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selector */}
            {product.requiresSize && (
              <div className="mt-6">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs uppercase tracking-[0.16em] text-[#777777]">
                    Size <span className="text-red-700">*</span>
                  </span>
                  <span className="text-xs text-[#777777]">
                    {selectedSize ? `Selected: ${selectedSize}` : 'Required'}
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-2" role="group" aria-label="Select garment size">
                  {product.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => {
                          setSelectedSize(size);
                          setValidationError(null);
                        }}
                        aria-pressed={active}
                        className={`h-11 font-mono text-xs font-semibold border transition-colors ${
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

            {validationError && (
              <p
                className="mt-3 p-2.5 bg-red-50 border border-red-200 text-xs font-medium text-red-700"
                role="alert"
              >
                {validationError}
              </p>
            )}

            {/* Quantity */}
            <div className="mt-6 flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.16em] text-[#777777]">
                Quantity
              </span>
              <div className="inline-flex items-center border border-black/15">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="h-10 w-10 flex items-center justify-center hover:bg-[#F5F4F1]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-12 text-center font-mono text-sm tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="h-10 w-10 flex items-center justify-center hover:bg-[#F5F4F1]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Primary Actions */}
            <div className="mt-6 space-y-2.5">
              <button
                type="button"
                onClick={handleAddToCart}
                className="w-full h-12 bg-[#080808] text-white text-xs font-semibold tracking-[0.18em] uppercase flex items-center justify-center gap-2 hover:bg-neutral-800 transition-colors"
              >
                <ShoppingBag className="h-4 w-4" />
                ADD TO CART — {formatBDT(product.price * quantity)}
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                className="w-full h-12 border border-[#080808] bg-white text-[#080808] text-xs font-semibold tracking-[0.18em] uppercase hover:bg-[#080808] hover:text-white transition-colors"
              >
                BUY NOW (WHATSAPP ORDER)
              </button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-20 pt-12 border-t border-black/10">
          <div className="mb-8">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#777777]">
              Complete The Look
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold uppercase text-[#080808]">
              Related Products
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>

      <ProductZoomModal
        isOpen={isZoomOpen}
        product={product}
        side={previewSide}
        colorName={selectedColor}
        customPhotoSrc={activeImageIndex > 0 ? gallery[activeImageIndex] : null}
        customAlt={
          activeImageIndex > 0
            ? `${product.name} editorial look ${activeImageIndex}`
            : undefined
        }
        onChangeSide={(nextSide) => {
          setActiveImageIndex(0);
          setPreviewSide(nextSide);
        }}
        onClose={() => setIsZoomOpen(false)}
      />
    </div>
  );
}
