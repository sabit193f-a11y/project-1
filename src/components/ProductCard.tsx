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
    <article className="group flex flex-col bg-white border border-black/8 transition-shadow duration-300 hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)]">
      {/* Studio Product Media Container */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#ECEAE4]">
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
          />
        </button>

        {/* Single subtle corner tag only (no badge clusters) */}
        {(discountPercent || product.isNewArrival) && (
          <span className="pointer-events-none absolute top-3 left-3 bg-[#080808] text-white font-mono text-[10px] tracking-[0.14em] uppercase px-2 py-0.5">
            {discountPercent ? `-${discountPercent}%` : 'NEW'}
          </span>
        )}

        {/* Top-right action icons */}
        <div className="absolute top-2.5 right-2.5 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className={`h-9 w-9 flex items-center justify-center transition-colors border ${
              wishlisted
                ? 'bg-[#080808] text-white border-[#080808]'
                : 'bg-white/95 text-[#080808] border-black/10 hover:bg-[#080808] hover:text-white'
            }`}
          >
            <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={() => openQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="h-9 w-9 flex items-center justify-center bg-white/95 text-[#080808] border border-black/10 hover:bg-[#080808] hover:text-white transition-colors"
          >
            <Eye className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {/* Product Metadata & Contiguous Quick-Select Purchase Strip */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-center justify-between gap-2 h-4 text-[11px] uppercase tracking-[0.12em] text-[#777777]">
            <span className="whitespace-nowrap shrink-0">{product.category}</span>
            <span className="truncate text-right">{selectedColor}</span>
          </div>

          <h3 className="mt-1.5 font-display text-[15px] sm:text-base font-semibold text-[#080808] leading-snug line-clamp-1">
            <button
              type="button"
              onClick={() => navigateTo('product', { productSlug: product.slug })}
              className="text-left hover:underline underline-offset-4 truncate block w-full"
            >
              {product.name}
            </button>
          </h3>

          <div className="mt-2 flex items-center justify-between gap-2">
            <div className="flex items-baseline gap-2.5 font-mono tabular-nums">
              <span className="text-[15px] font-medium text-[#080808]">
                {formatBDT(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-xs text-[#777777] line-through">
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
                          ? 'border-[#080808] ring-1 ring-[#080808] ring-offset-1 scale-110'
                          : 'border-black/25 hover:scale-110'
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Size Selection + Add to Cart */}
        <div className="mt-4 pt-3.5 border-t border-black/8 space-y-2.5">
          {product.requiresSize && (
            <div className="flex items-center justify-between gap-1.5">
              <span className="text-[11px] uppercase tracking-[0.12em] text-[#777777]">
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
                      className={`h-7 min-w-[28px] px-1.5 text-[11px] font-mono font-medium transition-colors border ${
                        active
                          ? 'bg-[#080808] text-white border-[#080808]'
                          : 'bg-transparent text-[#080808] border-black/15 hover:border-[#080808]'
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
            <p className="text-[11px] text-red-700 font-medium" role="alert">
              {sizePrompt} before adding to bag.
            </p>
          )}

          <button
            type="button"
            onClick={handleQuickAdd}
            className="w-full h-10 bg-[#080808] text-white text-xs font-medium tracking-[0.16em] uppercase flex items-center justify-center gap-2 hover:bg-neutral-800 transition-colors whitespace-nowrap"
          >
            <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.75} />
            ADD TO CART
          </button>
        </div>
      </div>
    </article>
  );
}
