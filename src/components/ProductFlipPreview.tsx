import { RotateCw, Shirt, ZoomIn } from 'lucide-react';
import { PreviewSide, Product } from '../types';
import {
  getPreviewHintLabel,
  getProductSideImage,
  hasProductBackView,
} from '../utils/storeLogic';
import { ProductVisual } from './ProductVisual';

interface ProductFlipPreviewProps {
  product: Product;
  side: PreviewSide;
  colorName?: string;
  onToggleSide: () => void;
  onOpenZoom?: (side: PreviewSide) => void;
  loading?: 'lazy' | 'eager';
  className?: string;
}

export function ProductFlipPreview({
  product,
  side,
  colorName,
  onToggleSide,
  onOpenZoom,
  loading = 'eager',
  className = '',
}: ProductFlipPreviewProps) {
  const isFlipped = side === 'back';
  const backAvailable = hasProductBackView(product, colorName);
  const frontSrc = getProductSideImage(product, 'front', colorName) || product.image;
  const backSrc = getProductSideImage(product, 'back', colorName);
  const hintLabel = getPreviewHintLabel(side);

  return (
    <div
      className={`group/flip relative w-full aspect-square bg-[#ECEAE4] overflow-hidden select-none ${className}`}
    >
      <button
        type="button"
        onClick={onToggleSide}
        aria-pressed={isFlipped}
        aria-label={`${product.name} ${side} view. ${hintLabel}`}
        data-preview-side={side}
        className="block w-full h-full text-left cursor-pointer flip-perspective focus-visible:outline-2 focus-visible:outline-[#080808]"
      >
        {/* 3D Horizontal Flip Stage (500ms smooth transition) */}
        <div className={`flip-card-inner ${isFlipped ? 'is-flipped' : ''}`}>
          {/* Front Face */}
          <div
            className="flip-card-face bg-[#ECEAE4]"
            aria-hidden={isFlipped}
          >
            <ProductVisual
              src={frontSrc}
              alt={`${product.name} — Front View`}
              title={product.name}
              variant={product.visualVariant}
              side="front"
              colorName={colorName}
              loading={loading}
              disableHoverZoom
            />
          </div>

          {/* Back Face */}
          <div
            className="flip-card-face flip-card-face-back bg-[#ECEAE4]"
            aria-hidden={!isFlipped}
          >
            {backAvailable ? (
              <ProductVisual
                src={backSrc || ''}
                alt={`${product.name} — Back View`}
                title={product.name}
                variant={product.visualVariant}
                side="back"
                colorName={colorName}
                loading={loading}
                disableHoverZoom
              />
            ) : (
              <div className="w-full h-full bg-[#ECEAE4] flex flex-col items-center justify-center p-6 text-center">
                <Shirt className="h-11 w-11 text-[#777777] mb-3" strokeWidth={1.3} />
                <span className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-[#080808]">
                  Back View Unavailable
                </span>
                <span className="mt-1.5 max-w-[220px] text-xs text-[#777777] leading-relaxed">
                  No back-view image is available for {product.name}.
                </span>
              </div>
            )}
          </div>
        </div>
      </button>

      {/* Side Indicator Tag (Top-Left) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 left-3 z-10 bg-white/90 text-[#080808] border border-black/10 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.16em] uppercase"
      >
        {side === 'front' ? 'FRONT VIEW' : 'BACK VIEW'}
      </span>

      {/* Fullscreen Zoom Trigger (Top-Right) */}
      {onOpenZoom && (
        <button
          type="button"
          onClick={() => onOpenZoom(side)}
          aria-label={`Zoom ${product.name} ${side} view`}
          className="absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 bg-white/95 text-[#080808] border border-black/15 px-2.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase hover:bg-[#080808] hover:text-white transition-colors shadow-xs"
        >
          <ZoomIn className="h-3.5 w-3.5" strokeWidth={2} />
          ZOOM
        </button>
      )}

      {/* Interactive Flip Hint (Bottom-Right) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 bg-[#080808]/85 text-white border border-white/15 px-2.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase transition-colors group-hover/flip:bg-[#080808]"
      >
        <RotateCw
          className={`h-3 w-3 transition-transform duration-500 ${
            isFlipped ? 'rotate-180' : ''
          }`}
          strokeWidth={2}
        />
        {hintLabel}
      </span>
    </div>
  );
}
