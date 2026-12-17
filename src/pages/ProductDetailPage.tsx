import { useEffect, useMemo, useRef, useState } from 'react';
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
    scrollByOffset,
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
  const sizeSectionRef = useRef<HTMLDivElement | null>(null);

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

  const scrollToSizeSelectorIfNeeded = () => {
    if (typeof window === 'undefined' || window.innerWidth >= 640 || !sizeSectionRef.current) {
      return;
    }
    const rect = sizeSectionRef.current.getBoundingClientRect();
    const topClearance = Math.min(340, Math.round(window.innerHeight * 0.36)) + 96;
    const bottomClearance = window.innerHeight - 76;
    if (rect.top < topClearance || rect.bottom > bottomClearance) {
      scrollByOffset(rect.top - topClearance - 12);
    }
  };

  const handleAddToCart = () => {
    const res = addToCart(product, selectedSize, selectedColor, quantity);
    if (!res.ok) {
      setValidationError(res.error || 'Please select a size.');
      scrollToSizeSelectorIfNeeded();
      return;
    }
    setValidationError(null);
    setIsCartOpen(true);
  };

  const handleBuyNow = () => {
    const res = addToCart(product, selectedSize, selectedColor, quantity);
    if (!res.ok) {
      setValidationError(res.error || 'Please select a size before continuing.');
      scrollToSizeSelectorIfNeeded();
      return;
    }
    setValidationError(null);
    navigateTo('checkout');
  };

  return (
    <div className="bg-theme-bg text-theme-text pb-20 sm:pb-0 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 pt-3 pb-6 sm:py-12">
        {/* Breadcrumb */}
        <div className="mb-2.5 sm:mb-6 flex items-center justify-between gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() =>
              navigateTo('shop', { category: product.category, direction: 'back' })
            }
            className="group min-h-[36px] sm:min-h-0 inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold tracking-[0.14em] sm:tracking-[0.16em] uppercase text-theme-muted hover:text-theme-text transition-colors truncate"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-1" />
            <span className="truncate">Back to {product.category}</span>
          </button>

          <span className="hidden sm:inline font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-theme-muted shrink-0">
            {product.category}
            {product.subcategory ? ` / ${product.subcategory}` : ''}
          </span>
        </div>

        {/* Main Split Layout: Sticky Mobile Preview + Contiguous Desktop Gallery Left, Purchase Module Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-8 lg:gap-12 items-start">
          {/* Gallery: dissolved into grid children on <640px so Sticky Preview tracks through the Purchase Module */}
          <div className="contents sm:block lg:col-span-7 sm:space-y-3">
            <div
              data-testid="mobile-pdp-sticky-preview"
              className="sticky top-[80px] z-20 -mx-3 px-3 pt-1.5 pb-2 bg-theme-bg/96 backdrop-blur-md border-b border-theme-border sm:static sm:z-auto sm:mx-0 sm:p-0 sm:bg-transparent sm:backdrop-blur-none sm:border-b-0 transition-colors duration-300"
            >
              <div className="h-[36dvh] min-h-[196px] max-h-[340px] w-full sm:h-auto sm:min-h-0 sm:max-h-none sm:aspect-square bg-theme-studio border border-theme-border overflow-hidden relative transition-colors duration-300">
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
                      stageClassName="h-full sm:h-auto sm:aspect-square"
                      imageClassName="object-contain sm:object-cover"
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
                        imageClassName="object-contain sm:object-cover"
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
            </div>

            <div
              data-lenis-prevent-horizontal
              className={`${
                !backAvailable && extraEditorialShots.length === 0 ? 'hidden sm:grid' : 'flex'
              } items-center gap-2 overflow-x-auto overscroll-x-contain pb-0.5 sm:pb-0 sm:grid sm:grid-cols-4 sm:gap-3`}
            >
              <button
                type="button"
                onClick={() => {
                  if (activeImageIndex !== 0) setHasSwitchedGallery(true);
                  setActiveImageIndex(0);
                  setPreviewSide('front');
                }}
                aria-label={`Show front view of ${product.name}`}
                aria-pressed={activeImageIndex === 0 && previewSide === 'front'}
                className={`relative w-14 h-14 shrink-0 sm:w-auto sm:h-auto sm:aspect-square bg-theme-studio overflow-hidden border transition-colors duration-300 ${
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
                      imageClassName={`object-cover ${product.imagePosition || 'object-center'}`}
                      disableHoverZoom
                    />
                    <span className="pointer-events-none absolute bottom-1 left-1 sm:bottom-1.5 sm:left-1.5 bg-theme-overlay text-theme-text px-1 sm:px-1.5 py-0.5 font-mono text-[8px] sm:text-[9px] font-semibold tracking-[0.1em] sm:tracking-[0.12em] uppercase transition-colors duration-300">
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
                      className={`relative w-14 h-14 shrink-0 sm:w-auto sm:h-auto sm:aspect-square bg-theme-studio overflow-hidden border transition-colors duration-300 ${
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
                        imageClassName={`object-cover ${product.imagePosition || 'object-center'}`}
                        disableHoverZoom
                      />
                      <span className="pointer-events-none absolute bottom-1 left-1 sm:bottom-1.5 sm:left-1.5 bg-theme-overlay text-theme-text px-1 sm:px-1.5 py-0.5 font-mono text-[8px] sm:text-[9px] font-semibold tracking-[0.1em] sm:tracking-[0.12em] uppercase transition-colors duration-300">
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
                        className={`w-14 h-14 shrink-0 sm:w-auto sm:h-auto sm:aspect-square bg-theme-studio overflow-hidden border transition-colors duration-300 ${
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
                          imageClassName={`object-cover ${product.imagePosition || 'object-center'}`}
                          disableHoverZoom
                        />
                      </button>
                    );
                  })}
                </div>
          </div>

          {/* Purchase Module */}
          <div className="lg:col-span-5 bg-theme-surface border border-theme-border p-3.5 sm:p-8 flex flex-col lg:sticky lg:top-28 transition-colors duration-300">
            {/* 1. Title & Wishlist */}
            <div className="order-1 sm:order-1 flex items-start justify-between gap-3 sm:gap-4">
              <div>
                <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.2em] text-theme-muted">
                  TWINS FASHION · {product.category}
                  {product.subcategory ? ` · ${product.subcategory}` : ''}
                </p>
                <h1 className="mt-1 sm:mt-2 font-display text-lg sm:text-3xl font-extrabold tracking-tight text-theme-text leading-tight select-text">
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

            {/* 2. Price */}
            <div className="order-2 sm:order-2 mt-2.5 sm:mt-4 flex items-baseline gap-2.5 sm:gap-3 font-mono tabular-nums select-text">
              <span className="text-xl sm:text-2xl font-bold text-theme-text">
                {formatBDT(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <>
                  <span className="text-xs sm:text-sm text-theme-muted line-through">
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

            {/* 3 on Desktop / 8 on Mobile: Description */}
            <p className="order-8 sm:order-3 mt-5 pt-4 border-t border-theme-border sm:mt-5 sm:pt-0 sm:border-t-0 text-sm text-theme-text-secondary leading-relaxed select-text">
              {product.description}
            </p>

            {/* 4 on Desktop / 9 on Mobile: Fabric & Fit specs */}
            <div className="order-9 sm:order-4 mt-4 pt-4 sm:mt-5 sm:pt-5 border-t border-theme-border grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="block uppercase tracking-[0.14em] text-theme-muted">
                  Fabric
                </span>
                <span className="mt-1 block font-medium text-theme-text select-text">
                  {product.fabric}
                </span>
              </div>
              <div>
                <span className="block uppercase tracking-[0.14em] text-theme-muted">
                  Fit
                </span>
                <span className="mt-1 block font-medium text-theme-text select-text">
                  {product.fit}
                </span>
              </div>
            </div>

            {/* 5 on Desktop / 3 on Mobile: Color Selector */}
            <div className="order-3 sm:order-5 mt-3.5 pt-3.5 sm:mt-6 sm:pt-5 border-t border-theme-border">
              <span className="block text-xs uppercase tracking-[0.16em] text-theme-muted mb-2 sm:mb-2.5 select-text">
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
                      className={`inline-flex items-center gap-2 min-h-[40px] sm:min-h-0 px-3 sm:px-3.5 py-2 text-xs font-medium border transition-colors duration-300 select-text ${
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

            {/* 6 on Desktop / 4 on Mobile: Size Selector */}
            {product.requiresSize && (
              <div ref={sizeSectionRef} className="order-4 sm:order-6 mt-4 sm:mt-6">
                <div className="flex items-center justify-between mb-2 sm:mb-2.5">
                  <span className="text-xs uppercase tracking-[0.16em] text-theme-muted">
                    Size <span className="text-theme-danger">*</span>
                  </span>
                  <span className="text-xs text-theme-muted select-text">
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
                        className={`h-11 font-mono text-xs font-semibold border transition-colors duration-300 select-text ${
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

            {/* 7 on Desktop / 5 on Mobile: Validation Error */}
            {validationError && (
              <p
                className="order-5 sm:order-7 mt-3 p-2.5 bg-theme-danger-bg border border-theme-danger-border text-xs font-medium text-theme-danger animate-section-fade"
                role="alert"
              >
                {validationError}
              </p>
            )}

            {/* 8 on Desktop / 6 on Mobile: Quantity */}
            <div className="order-6 sm:order-8 mt-4 sm:mt-6 flex items-center justify-between">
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

            {/* 9 on Desktop / 7 on Mobile: Primary Actions */}
            <div className="order-7 sm:order-9 mt-4 sm:mt-6 space-y-2.5">
              <button
                type="button"
                onClick={handleAddToCart}
                className="hidden sm:flex w-full h-12 px-4 bg-theme-accent text-theme-accent-fg text-xs font-semibold tracking-[0.18em] uppercase items-center justify-center gap-2 hover:bg-theme-accent-hover transition-colors duration-300"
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

      {/* Mobile Compact Sticky Add-to-Cart Bar */}
      <div
        data-testid="mobile-pdp-sticky-bar"
        className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-theme-surface/96 backdrop-blur-md border-t border-theme-border px-3 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-6px_20px_rgba(0,0,0,0.08)] dark:shadow-[0_-6px_24px_rgba(0,0,0,0.45)] transition-colors duration-300"
      >
        <div className="flex items-center justify-between gap-2.5">
          <div className="min-w-0 flex-1 select-text">
            <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-theme-muted truncate">
              {selectedColor}
              {product.requiresSize ? ` · ${selectedSize || 'Pick Size'}` : ''}
              {quantity > 1 ? ` · ×${quantity}` : ''}
            </p>
            <p className="font-mono text-sm font-bold text-theme-text tabular-nums leading-tight">
              {formatBDT(product.price * quantity)}
            </p>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            aria-label={`Add ${product.name} to cart for ${formatBDT(product.price * quantity)}`}
            className="shrink-0 h-11 px-4 bg-theme-accent text-theme-accent-fg text-[11px] font-semibold tracking-[0.12em] uppercase inline-flex items-center justify-center gap-1.5 hover:bg-theme-accent-hover transition-colors duration-300 whitespace-nowrap"
          >
            <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
            <span>ADD TO CART</span>
          </button>
        </div>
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
