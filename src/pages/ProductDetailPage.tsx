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
  const [hasSwitchedGallery, setHasSwitchedGallery] = useState(false);
  const [previewSide, setPreviewSide] = useState<PreviewSide>('front');
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || 'Standard');
  const [quantity, setQuantity] = useState(1);
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    setActiveImageIndex(0);
    setHasSwitchedGallery(false);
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
    <div className="bg-theme-bg text-theme-text transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-5 sm:py-12">
        {/* Breadcrumb */}
        <div className="mb-4 sm:mb-6 flex items-center justify-between gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() =>
              navigateTo('shop', { category: product.category, direction: 'back' })
            }
            className="group min-h-[40px] sm:min-h-0 inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold tracking-[0.14em] sm:tracking-[0.16em] uppercase text-theme-muted hover:text-theme-text transition-colors truncate"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-1" />
            <span className="truncate">Back to {product.category}</span>
          </button>

          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-theme-muted shrink-0">
            {product.category}
          </span>
        </div>

        {/* Main Split Layout: Gallery Left, Contiguous Purchase Module Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-start">
          {/* Gallery */}
          <div className="lg:col-span-7 space-y-2.5 sm:space-y-3">
            <div className="aspect-square w-full bg-theme-studio border border-theme-border overflow-hidden relative transition-colors duration-300">
              {activeImageIndex === 0 ? (
                <div
                  key="flip-stage"
                  className={`w-full h-full ${hasSwitchedGallery ? 'animate-section-fade' : ''}`}
                >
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
                </div>
              ) : (
                <div key={`editorial-${activeImageIndex}`} className="relative w-full h-full animate-section-fade">
                  <button
                    type="button"
                    onClick={() => {
                      setHasSwitchedGallery(true);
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
                      className="pointer-events-none absolute bottom-2.5 right-2.5 sm:bottom-3 sm:right-3 bg-theme-overlay text-theme-text border border-theme-border px-2 sm:px-2.5 py-1 sm:py-1.5 font-mono text-[9px] sm:text-[10px] font-semibold tracking-[0.12em] sm:tracking-[0.14em] uppercase transition-colors duration-300"
                    >
                      CLICK FOR FRONT / BACK VIEW
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsZoomOpen(true)}
                    aria-label={`Zoom editorial image of ${product.name}`}
                    className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 z-20 min-h-[36px] sm:min-h-0 inline-flex items-center gap-1.5 bg-theme-overlay text-theme-text border border-theme-border px-2.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase hover:bg-theme-accent hover:text-theme-accent-fg transition-colors duration-300 shadow-xs"
                  >
                    <ZoomIn className="h-3.5 w-3.5" strokeWidth={2} />
                    ZOOM
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-4 gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => {
                  if (activeImageIndex !== 0) setHasSwitchedGallery(true);
                  setActiveImageIndex(0);
                  setPreviewSide('front');
                }}
                aria-label={`Show front view of ${product.name}`}
                aria-pressed={activeImageIndex === 0 && previewSide === 'front'}
                className={`relative aspect-square bg-theme-studio overflow-hidden border transition-colors duration-300 ${
                  activeImageIndex === 0 && previewSide === 'front'
                    ? 'border-theme-text ring-1 ring-theme-text'
                    : 'border-theme-border opacity-75 hover:opacity-100'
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
                <span className="pointer-events-none absolute bottom-1.5 left-1.5 bg-theme-overlay text-theme-text px-1.5 py-0.5 font-mono text-[9px] font-semibold tracking-[0.12em] uppercase transition-colors duration-300">
                  FRONT
                </span>
              </button>

              {backAvailable && (
                <button
                  type="button"
                  onClick={() => {
                    if (activeImageIndex !== 0) setHasSwitchedGallery(true);
                    setActiveImageIndex(0);
                    setPreviewSide('back');
                  }}
                  aria-label={`Show back view of ${product.name}`}
                  aria-pressed={activeImageIndex === 0 && previewSide === 'back'}
                  className={`relative aspect-square bg-theme-studio overflow-hidden border transition-colors duration-300 ${
                    activeImageIndex === 0 && previewSide === 'back'
                      ? 'border-theme-text ring-1 ring-theme-text'
                      : 'border-theme-border opacity-75 hover:opacity-100'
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
                  <span className="pointer-events-none absolute bottom-1.5 left-1.5 bg-theme-overlay text-theme-text px-1.5 py-0.5 font-mono text-[9px] font-semibold tracking-[0.12em] uppercase transition-colors duration-300">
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
                    onClick={() => {
                      setHasSwitchedGallery(true);
                      setActiveImageIndex(galleryIdx);
                    }}
                    aria-label={`Show editorial image ${galleryIdx} of ${product.name}`}
                    aria-pressed={activeImageIndex === galleryIdx}
                    className={`aspect-square bg-theme-studio overflow-hidden border transition-colors duration-300 ${
                      activeImageIndex === galleryIdx
                        ? 'border-theme-text ring-1 ring-theme-text'
                        : 'border-theme-border opacity-75 hover:opacity-100'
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
          <div className="lg:col-span-5 bg-theme-surface border border-theme-border p-4 sm:p-8 lg:sticky lg:top-28 transition-colors duration-300">
            <div className="flex items-start justify-between gap-3 sm:gap-4">
              <div>
                <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.2em] text-theme-muted">
                  TWINS FASHION · {product.category}
                </p>
                <h1 className="mt-1.5 sm:mt-2 font-display text-xl sm:text-3xl font-extrabold tracking-tight text-theme-text leading-tight">
                  {product.name}
                </h1>
              </div>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                className={`h-11 w-11 sm:h-10 sm:w-10 shrink-0 flex items-center justify-center border transition-colors duration-300 ${
                  wishlisted
                    ? 'bg-theme-accent text-theme-accent-fg border-theme-accent'
                    : 'border-theme-border-strong text-theme-text hover:border-theme-text'
                }`}
              >
                <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Price */}
            <div className="mt-4 flex items-baseline gap-3 font-mono tabular-nums">
              <span className="text-2xl font-bold text-theme-text">
                {formatBDT(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <>
                  <span className="text-sm text-theme-muted line-through">
                    {formatBDT(product.originalPrice)}
                  </span>
                  {discountPercent && (
                    <span className="text-xs font-semibold text-theme-text">
                      Save {discountPercent}%
                    </span>
                  )}
                </>
              )}
            </div>

            <p className="mt-5 text-sm text-theme-text-secondary leading-relaxed">
              {product.description}
            </p>

            {/* Fabric & Fit specs */}
            <div className="mt-5 pt-5 border-t border-theme-border grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="block uppercase tracking-[0.14em] text-theme-muted">
                  Fabric
                </span>
                <span className="mt-1 block font-medium text-theme-text">
                  {product.fabric}
                </span>
              </div>
              <div>
                <span className="block uppercase tracking-[0.14em] text-theme-muted">
                  Fit
                </span>
                <span className="mt-1 block font-medium text-theme-text">
                  {product.fit}
                </span>
              </div>
            </div>

            {/* Color Selector */}
            <div className="mt-6 pt-5 border-t border-theme-border">
              <span className="block text-xs uppercase tracking-[0.16em] text-theme-muted mb-2.5">
                Color: <strong className="text-theme-text">{selectedColor}</strong>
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
                      className={`inline-flex items-center gap-2 min-h-[40px] sm:min-h-0 px-3 sm:px-3.5 py-2 text-xs font-medium border transition-colors duration-300 ${
                        active
                          ? 'bg-theme-accent text-theme-accent-fg border-theme-accent'
                          : 'bg-theme-input text-theme-text border-theme-border-strong hover:border-theme-text'
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-theme-border-strong"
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
              <div className="mt-5 sm:mt-6">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs uppercase tracking-[0.16em] text-theme-muted">
                    Size <span className="text-theme-danger">*</span>
                  </span>
                  <span className="text-xs text-theme-muted">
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
                        className={`h-11 font-mono text-xs font-semibold border transition-colors duration-300 ${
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

            {validationError && (
              <p
                className="mt-3 p-2.5 bg-theme-danger-bg border border-theme-danger-border text-xs font-medium text-theme-danger animate-section-fade"
                role="alert"
              >
                {validationError}
              </p>
            )}

            {/* Quantity */}
            <div className="mt-5 sm:mt-6 flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.16em] text-theme-muted">
                Quantity
              </span>
              <div className="inline-flex items-center border border-theme-border-strong">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="h-11 w-11 sm:h-10 sm:w-10 flex items-center justify-center hover:bg-theme-surface-hover transition-colors"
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
                  className="h-11 w-11 sm:h-10 sm:w-10 flex items-center justify-center hover:bg-theme-surface-hover transition-colors"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Primary Actions */}
            <div className="mt-5 sm:mt-6 space-y-2.5">
              <button
                type="button"
                onClick={handleAddToCart}
                className="w-full h-12 px-4 bg-theme-accent text-theme-accent-fg text-[11px] sm:text-xs font-semibold tracking-[0.12em] sm:tracking-[0.18em] uppercase flex items-center justify-center gap-2 hover:bg-theme-accent-hover transition-colors duration-300"
              >
                <ShoppingBag className="h-4 w-4 shrink-0" />
                ADD TO CART — {formatBDT(product.price * quantity)}
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                className="w-full h-12 px-4 border border-theme-text bg-theme-input text-theme-text text-[11px] sm:text-xs font-semibold tracking-[0.12em] sm:tracking-[0.18em] uppercase hover:bg-theme-accent hover:text-theme-accent-fg transition-colors duration-300"
              >
                BUY NOW (WHATSAPP ORDER)
              </button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-12 sm:mt-20 pt-8 sm:pt-12 border-t border-theme-border">
          <div className="mb-6 sm:mb-8">
            <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] text-theme-muted">
              Complete The Look
            </p>
            <h2 className="mt-1 font-display text-xl sm:text-3xl font-bold uppercase text-theme-text">
              Related Products
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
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
