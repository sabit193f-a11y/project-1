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
  stageClassName?: string;
  imageClassName?: string;
}

export function ProductFlipPreview({
  product,
  side,
  colorName,
  onToggleSide,
  onOpenZoom,
  loading = 'eager',
  className = '',
  stageClassName = 'aspect-square',
  imageClassName = 'object-cover',
}: ProductFlipPreviewProps) {
  const backAvailable = hasProductBackView(product, colorName);
  const isFlipped = backAvailable && side === 'back';
  const effectiveSide: PreviewSide = backAvailable ? side : 'front';
  const frontSrc = getProductSideImage(product, 'front', colorName) || product.image;
  const backSrc = getProductSideImage(product, 'back', colorName);
  const hintLabel = getPreviewHintLabel(effectiveSide);
  const resolvedImageClassName = `${imageClassName} ${product.imagePosition || 'object-center'}`.trim();

  const handleStageClick = () => {
    if (backAvailable) {
      onToggleSide();
    } else if (onOpenZoom) {
      onOpenZoom('front');
    }
  };

  return (
    <div
      className={`group/flip relative w-full ${stageClassName} bg-theme-studio overflow-hidden select-none transition-colors duration-300 ${className}`}
    >
      <button
        type="button"
        onClick={handleStageClick}
        aria-pressed={backAvailable ? isFlipped : undefined}
        aria-label={
          backAvailable
            ? `${product.name} ${effectiveSide} view. ${hintLabel}`
            : `${product.name} studio preview${onOpenZoom ? '. Click to zoom' : ''}`
        }
        data-preview-side={effectiveSide}
        className="block w-full h-full text-left cursor-pointer flip-perspective focus-visible:outline-2 focus-visible:outline-theme-text"
      >
        {/* 3D Horizontal Flip Stage (500ms smooth transition) */}
        <div className={`flip-card-inner ${isFlipped ? 'is-flipped' : ''}`}>
          {/* Front Face */}
          <div
            className="flip-card-face bg-theme-studio"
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
              imageClassName={resolvedImageClassName}
              disableHoverZoom
            />
          </div>

          {/* Back Face */}
          <div
            className="flip-card-face flip-card-face-back bg-theme-studio"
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
                imageClassName={resolvedImageClassName}
                disableHoverZoom
              />
            ) : (
              <div className="w-full h-full bg-theme-studio flex flex-col items-center justify-center p-4 sm:p-6 text-center">
                <Shirt className="h-8 w-8 sm:h-11 sm:w-11 text-theme-muted mb-2 sm:mb-3" strokeWidth={1.3} />
                <span className="font-display text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-theme-text">
                  Back View Unavailable
                </span>
                <span className="mt-1 sm:mt-1.5 max-w-[220px] text-[11px] sm:text-xs text-theme-muted leading-relaxed">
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
        className="pointer-events-none absolute top-2.5 left-2.5 sm:top-3 sm:left-3 z-10 bg-theme-overlay text-theme-text border border-theme-border px-2 sm:px-2.5 py-1 font-mono text-[9px] sm:text-[10px] font-semibold tracking-[0.14em] sm:tracking-[0.16em] uppercase transition-colors duration-300"
      >
        {backAvailable ? (effectiveSide === 'front' ? 'FRONT VIEW' : 'BACK VIEW') : 'STUDIO VIEW'}
      </span>

      {/* Fullscreen Zoom Trigger (Top-Right) */}
      {onOpenZoom && (
        <button
          type="button"
          onClick={() => onOpenZoom(effectiveSide)}
          aria-label={`Zoom ${product.name} ${effectiveSide} view`}
          className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 z-20 min-h-[36px] sm:min-h-0 inline-flex items-center gap-1.5 bg-theme-overlay text-theme-text border border-theme-border px-2.5 py-1.5 font-mono text-[9.5px] sm:text-[10px] font-semibold tracking-[0.12em] sm:tracking-[0.14em] uppercase hover:bg-theme-accent hover:text-theme-accent-fg transition-colors duration-300 shadow-xs"
        >
          <ZoomIn className="h-3.5 w-3.5" strokeWidth={2} />
          ZOOM
        </button>
      )}

      {/* Interactive Flip Hint (Bottom-Right) — shown only when dedicated back view exists */}
      {backAvailable && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2.5 right-2.5 sm:bottom-3 sm:right-3 z-10 max-w-[calc(100%-20px)] inline-flex items-center gap-1.5 bg-theme-overlay text-theme-text border border-theme-border px-2 sm:px-2.5 py-1 sm:py-1.5 font-mono text-[9px] sm:text-[10px] font-semibold tracking-[0.1em] sm:tracking-[0.14em] uppercase transition-colors duration-300 group-hover/flip:bg-theme-accent group-hover/flip:text-theme-accent-fg"
        >
          <RotateCw
            className={`h-3 w-3 shrink-0 transition-transform duration-500 ${
              isFlipped ? 'rotate-180' : ''
            }`}
            strokeWidth={2}
          />
          <span className="truncate">{hintLabel}</span>
        </span>
      )}
    </div>
  );
}
