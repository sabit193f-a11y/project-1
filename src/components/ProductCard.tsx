import { useEffect, useState } from 'react';
import { Eye, Heart, ShoppingBag } from 'lucide-react';
import { Product } from '../types';
import { formatBDT, getProductSideImage } from '../utils/storeLogic';
import { useStore } from '../context/StoreContext';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { navigateTo, openQuickView, addToCart, toggleWishlist, isWishlisted } = useStore();
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>(
    product.colors[0]?.name || 'Standard'
  );
  const [sizePrompt, setSizePrompt] = useState<string | null>(null);

  useEffect(() => {
    setSelectedColor(product.colors[0]?.name || 'Standard');
  }, [product]);

  const wishlisted = isWishlisted(product.id);
  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null;

  const displayedImage =
    getProductSideImage(product, 'front', selectedColor) || product.image;

  const handleQuickAdd = () => {
    if (product.requiresSize && !selectedSize) {
      setSizePrompt('Select a size');
      return;
    }
    const result = addToCart(product, selectedSize, selectedColor, 1);
    if (!result.ok && result.error) {
      setSizePrompt('Select a size');
    } else {
      setSizePrompt(null);
    }
  };

  return (
    <article className="group flex flex-col bg-theme-surface border border-theme-border transition-[background-color,border-color,box-shadow] duration-300 hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_12px_30px_rgba(0,0,0,0.45)]">
      {/* Studio Product Media Container */}
      <div className="relative aspect-square w-full overflow-hidden bg-theme-studio transition-colors duration-300">
        <button
          type="button"
          onClick={() => navigateTo('product', { productSlug: product.slug })}
          className="block w-full h-full text-left"
          aria-label={`View details for ${product.name}`}
        >
          <ProductVisual
            src={displayedImage}
            alt={`${product.name} — ${selectedColor}`}
            title={product.name}
            variant={product.visualVariant}
            colorName={selectedColor}
            loading="lazy"
            imageClassName={`object-cover ${product.imagePosition || 'object-center'}`}
          />
        </button>

        {/* Single subtle corner tag only (no badge clusters) */}
        {(discountPercent || product.isNewArrival) && (
          <span className="pointer-events-none absolute top-2 left-2 sm:top-3 sm:left-3 bg-theme-accent text-theme-accent-fg font-mono text-[9px] sm:text-[10px] tracking-[0.12em] sm:tracking-[0.14em] uppercase px-1.5 sm:px-2 py-0.5 transition-colors duration-300">
            {discountPercent ? `-${discountPercent}%` : 'NEW'}
          </span>
        )}

        {/* Top-right action icons (on mobile only keep Wishlist to avoid image clutter; desktop keeps both) */}
        <div className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 flex flex-col gap-1 sm:gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className={`h-9 w-9 flex items-center justify-center transition-colors duration-300 border ${
              wishlisted
                ? 'bg-theme-accent text-theme-accent-fg border-theme-accent'
                : 'bg-theme-overlay text-theme-text border-theme-border hover:bg-theme-accent hover:text-theme-accent-fg hover:border-theme-accent'
            }`}
          >
            <Heart className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${wishlisted ? 'fill-current' : ''}`} strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={() => openQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="hidden sm:flex h-9 w-9 items-center justify-center bg-theme-overlay text-theme-text border border-theme-border hover:bg-theme-accent hover:text-theme-accent-fg hover:border-theme-accent transition-colors duration-300"
          >
            <Eye className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {/* Product Metadata & Contiguous Quick-Select Purchase Strip */}
      <div className="flex flex-1 flex-col justify-between p-2.5 sm:p-5">
        <div>
          <div className="hidden sm:flex items-center justify-between gap-2 h-4 text-[11px] uppercase tracking-[0.12em] text-theme-muted transition-colors duration-300">
            <span className="truncate">{product.category}</span>
            <span className="truncate text-right shrink-0 max-w-[48%] select-text">{selectedColor}</span>
          </div>

          <h3 className="mt-0.5 sm:mt-1.5 font-display text-[13px] sm:text-base font-semibold text-theme-text leading-snug line-clamp-2 sm:line-clamp-1 select-text transition-colors duration-300">
            <button
              type="button"
              onClick={() => {
                if (typeof window !== 'undefined' && window.getSelection()?.toString().trim()) {
                  return;
                }
                navigateTo('product', { productSlug: product.slug });
              }}
              className="text-left hover:underline underline-offset-4 sm:truncate block w-full select-text"
            >
              {product.name}
            </button>
          </h3>

          <div className="mt-1.5 sm:mt-2 flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
            <div className="flex items-baseline gap-1.5 sm:gap-2.5 font-mono tabular-nums select-text">
              <span className="text-[13px] sm:text-[15px] font-semibold sm:font-medium text-theme-text transition-colors duration-300">
                {formatBDT(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-[11px] sm:text-xs text-theme-muted line-through transition-colors duration-300">
                  {formatBDT(product.originalPrice)}
                </span>
              )}
            </div>

            {product.colors.length > 1 && (
              <div
                className="flex items-center gap-1.5"
                role="group"
                aria-label={`Select color for ${product.name}`}
              >
                {product.colors.map((color) => {
                  const active = selectedColor === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color.name)}
                      title={color.name}
                      aria-label={`Select color ${color.name} for ${product.name}`}
                      aria-pressed={active}
                      className={`h-4 w-4 rounded-full border transition-transform ${
                        active
                          ? 'border-theme-text ring-1 ring-theme-text ring-offset-1 ring-offset-theme-surface scale-110'
                          : 'border-theme-border-strong hover:scale-110'
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Mobile: Single Clean Action -> Quick Shop Bottom Sheet; Desktop (sm+): Inline Size + Add to Cart */}
        <div className="mt-2.5 sm:mt-4 pt-2 sm:pt-3.5 border-t border-theme-border space-y-2 sm:space-y-2.5 transition-colors duration-300">
          <button
            type="button"
            onClick={() => openQuickView(product)}
            className="sm:hidden w-full h-10 bg-theme-accent text-theme-accent-fg text-[10.5px] font-semibold tracking-[0.12em] uppercase flex items-center justify-center gap-1.5 hover:bg-theme-accent-hover transition-colors duration-300 whitespace-nowrap"
          >
            <ShoppingBag className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
            ADD TO CART
          </button>

          {product.requiresSize && (
            <div className="hidden sm:flex items-center justify-between gap-1.5">
              <span className="text-[11px] uppercase tracking-[0.12em] text-theme-muted transition-colors duration-300">
                Size
              </span>
              <div className="flex items-center gap-1" role="group" aria-label={`Select size for ${product.name}`}>
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => {
                        setSelectedSize(size);
                        setSizePrompt(null);
                      }}
                      aria-pressed={active}
                      className={`h-7 min-w-[28px] px-1.5 text-[11px] font-mono font-medium transition-colors duration-300 border select-text ${
                        active
                          ? 'bg-theme-accent text-theme-accent-fg border-theme-accent'
                          : 'bg-transparent text-theme-text border-theme-border-strong hover:border-theme-text'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {sizePrompt && (
            <p className="hidden sm:block text-[11px] text-theme-danger font-medium animate-section-fade" role="alert">
              {sizePrompt} before adding to bag.
            </p>
          )}

          <button
            type="button"
            onClick={handleQuickAdd}
            className="hidden sm:flex w-full h-10 bg-theme-accent text-theme-accent-fg text-xs font-medium tracking-[0.16em] uppercase items-center justify-center gap-2 hover:bg-theme-accent-hover transition-colors duration-300 whitespace-nowrap"
          >
            <ShoppingBag className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
            ADD TO CART
          </button>
        </div>
      </div>
    </article>
  );
}
