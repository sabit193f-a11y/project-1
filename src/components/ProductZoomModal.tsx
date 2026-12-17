import { useCallback, useEffect, useRef, useState } from 'react';
import { Minus, Plus, RotateCcw, X } from 'lucide-react';
import { PreviewSide, Product } from '../types';
import { useStore } from '../context/StoreContext';
import { useAnimatedVisibility } from '../hooks/useAnimatedVisibility';
import { getProductSideImage, hasProductBackView } from '../utils/storeLogic';
import { ProductVisual } from './ProductVisual';

interface ProductZoomModalProps {
  isOpen: boolean;
  product: Product;
  side: PreviewSide;
  colorName?: string;
  customPhotoSrc?: string | null;
  customAlt?: string;
  onChangeSide: (side: PreviewSide) => void;
  onClose: () => void;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 3.2;

export function ProductZoomModal({
  isOpen,
  product,
  side,
  colorName,
  customPhotoSrc,
  customAlt,
  onChangeSide,
  onClose,
}: ProductZoomModalProps) {
  const { lockBodyScroll } = useStore();
  const { shouldRender, isClosing } = useAnimatedVisibility(isOpen, 200);
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const scaleRef = useRef(scale);
  scaleRef.current = scale;
  const pointerStartRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);
  const movedRef = useRef(false);
  const pinchRef = useRef<{ startDist: number; startScale: number } | null>(null);

  const resetTransform = useCallback(() => {
    setScale(1);
    setPan({ x: 0, y: 0 });
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isOpen) {
      resetTransform();
    }
  }, [isOpen, customPhotoSrc, resetTransform]);

  useEffect(() => {
    if (isOpen) {
      setPan({ x: 0, y: 0 });
    }
  }, [isOpen, side]);

  useEffect(() => {
    if (!shouldRender) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const releaseLock = lockBodyScroll();
    return () => {
      document.body.style.overflow = prevOverflow;
      releaseLock();
    };
  }, [shouldRender, lockBodyScroll]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [isOpen, onClose]);

  const clampPan = useCallback((nextX: number, nextY: number, currentScale: number) => {
    if (currentScale <= 1) return { x: 0, y: 0 };
    const stage = stageRef.current;
    const maxOffsetX = stage ? (stage.clientWidth * (currentScale - 1)) / 2 + 40 : 260;
    const maxOffsetY = stage ? (stage.clientHeight * (currentScale - 1)) / 2 + 40 : 260;
    return {
      x: Math.max(-maxOffsetX, Math.min(maxOffsetX, nextX)),
      y: Math.max(-maxOffsetY, Math.min(maxOffsetY, nextY)),
    };
  }, []);

  const applyZoom = useCallback(
    (nextScale: number) => {
      const clamped = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, Number(nextScale.toFixed(2))));
      setScale(clamped);
      if (clamped <= 1) {
        setPan({ x: 0, y: 0 });
      } else {
        setPan((prev) => clampPan(prev.x, prev.y, clamped));
      }
    },
    [clampPan]
  );

  useEffect(() => {
    const stage = stageRef.current;
    if (!shouldRender || !stage) return;

    const getDist = (touches: TouchList) => {
      const dx = touches[0].clientX - touches[1].clientX;
      const dy = touches[0].clientY - touches[1].clientY;
      return Math.hypot(dx, dy);
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      applyZoom(scaleRef.current + (e.deltaY < 0 ? 0.35 : -0.35));
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 2 && pinchRef.current) {
        e.preventDefault();
        movedRef.current = true;
        const dist = getDist(e.touches);
        const ratio = dist / (pinchRef.current.startDist || 1);
        applyZoom(pinchRef.current.startScale * ratio);
      } else if (e.touches.length === 1 && pointerStartRef.current && scaleRef.current > 1) {
        e.preventDefault();
        const dx = e.touches[0].clientX - pointerStartRef.current.x;
        const dy = e.touches[0].clientY - pointerStartRef.current.y;
        if (Math.hypot(dx, dy) > 5) {
          movedRef.current = true;
        }
        setPan(
          clampPan(
            pointerStartRef.current.panX + dx,
            pointerStartRef.current.panY + dy,
            scaleRef.current
          )
        );
      }
    };

    stage.addEventListener('wheel', onWheel, { passive: false });
    stage.addEventListener('touchmove', onTouchMove, { passive: false });
    return () => {
      stage.removeEventListener('wheel', onWheel);
      stage.removeEventListener('touchmove', onTouchMove);
    };
  }, [shouldRender, applyZoom, clampPan]);

  if (!shouldRender) return null;

  const isEditorialCustom = Boolean(customPhotoSrc);
  const backAvailable = !isEditorialCustom && hasProductBackView(product, colorName);
  const activeSrc =
    customPhotoSrc ||
    getProductSideImage(product, side, colorName) ||
    product.image;

  const handleStageClick = () => {
    if (movedRef.current) {
      movedRef.current = false;
      return;
    }
    if (scale < 1.8) {
      applyZoom(2.2);
    } else if (scale < 2.9) {
      applyZoom(3.2);
    } else {
      resetTransform();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    movedRef.current = false;
    if (scale <= 1) return;
    setIsDragging(true);
    pointerStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerStartRef.current || e.pointerType === 'touch') return;
    const dx = e.clientX - pointerStartRef.current.x;
    const dy = e.clientY - pointerStartRef.current.y;
    if (Math.hypot(dx, dy) > 5) {
      movedRef.current = true;
    }
    setPan(
      clampPan(
        pointerStartRef.current.panX + dx,
        pointerStartRef.current.panY + dy,
        scale
      )
    );
  };

  const handlePointerUp = () => {
    pointerStartRef.current = null;
    setIsDragging(false);
  };

  const getTouchDistance = (touches: React.TouchList) => {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.hypot(dx, dy);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    movedRef.current = false;
    if (e.touches.length === 2) {
      pinchRef.current = {
        startDist: getTouchDistance(e.touches),
        startScale: scale,
      };
      pointerStartRef.current = null;
    } else if (e.touches.length === 1 && scale > 1) {
      pointerStartRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
        panX: pan.x,
        panY: pan.y,
      };
    }
  };

  const handleTouchEnd = () => {
    pinchRef.current = null;
    pointerStartRef.current = null;
  };

  return (
    <div
      data-lenis-prevent
      className={`fixed inset-0 z-[60] bg-theme-bg/96 backdrop-blur-sm text-theme-text flex flex-col select-none transition-colors duration-300 ${
        isClosing ? 'animate-zoom-out' : 'animate-zoom-in'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label={`Zoom preview for ${product.name}`}
    >
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 px-3 sm:px-6 py-2.5 sm:py-3.5 border-b border-theme-border bg-theme-surface transition-colors duration-300">
        <div className="min-w-0 flex-1 sm:flex-initial">
          <p className="font-display text-sm sm:text-base font-bold tracking-wide truncate text-theme-text">
            {product.name}
          </p>
          <p className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-theme-muted truncate">
            {colorName ? `${colorName} · ` : ''}
            {isEditorialCustom ? 'Editorial Detail' : side === 'front' ? 'Front View' : 'Back View'}
          </p>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-1.5 sm:gap-3 w-full sm:w-auto">
          {/* Front / Back Switcher */}
          {backAvailable && (
            <div className="inline-flex border border-theme-border-strong">
              <button
                type="button"
                onClick={() => onChangeSide('front')}
                aria-pressed={side === 'front'}
                className={`h-9 px-2.5 sm:px-3 font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.14em] transition-colors duration-300 ${
                  side === 'front'
                    ? 'bg-theme-accent text-theme-accent-fg font-semibold'
                    : 'text-theme-muted hover:text-theme-text'
                }`}
              >
                Front
              </button>
              <button
                type="button"
                onClick={() => onChangeSide('back')}
                aria-pressed={side === 'back'}
                className={`h-9 px-2.5 sm:px-3 font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.14em] transition-colors duration-300 ${
                  side === 'back'
                    ? 'bg-theme-accent text-theme-accent-fg font-semibold'
                    : 'text-theme-muted hover:text-theme-text'
                }`}
              >
                Back
              </button>
            </div>
          )}

          {/* Zoom Level Controls */}
          <div className="inline-flex items-center border border-theme-border-strong">
            <button
              type="button"
              onClick={() => applyZoom(scale - 0.6)}
              disabled={scale <= MIN_ZOOM}
              aria-label="Zoom out"
              className="h-9 w-8 sm:w-9 flex items-center justify-center text-theme-text hover:bg-theme-surface-hover disabled:opacity-35 transition-colors"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span
              data-testid="zoom-level-readout"
              className="w-10 sm:w-12 text-center font-mono text-[11px] sm:text-xs tabular-nums text-theme-text-secondary"
            >
              {Math.round(scale * 100)}%
            </span>
            <button
              type="button"
              onClick={() => applyZoom(scale + 0.6)}
              disabled={scale >= MAX_ZOOM}
              aria-label="Zoom in"
              className="h-9 w-8 sm:w-9 flex items-center justify-center text-theme-text hover:bg-theme-surface-hover disabled:opacity-35 transition-colors"
            >
              <Plus className="h-4 w-4" />
            </button>
            {scale > 1 && (
              <button
                type="button"
                onClick={resetTransform}
                aria-label="Reset zoom"
                className="h-9 px-2 sm:px-2.5 border-l border-theme-border-strong flex items-center justify-center text-theme-muted hover:text-theme-text hover:bg-theme-surface-hover transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close zoom preview"
            className="h-9 px-2.5 sm:px-3 border border-theme-accent bg-theme-accent text-theme-accent-fg hover:bg-theme-accent-hover transition-colors duration-300 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em]"
          >
            <X className="h-4 w-4" />
            <span className="hidden sm:inline">Close</span>
          </button>
        </div>
      </div>

      {/* Main Zoomable Stage */}
      <div
        className="flex-1 flex items-center justify-center p-3 sm:p-8 overflow-hidden"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div
          ref={stageRef}
          onClick={handleStageClick}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          data-zoom-scale={scale}
          className={`relative aspect-square w-full max-w-[min(92vw,62dvh)] sm:max-w-[min(86vw,70vh)] bg-theme-studio overflow-hidden border border-theme-border shadow-2xl touch-none transition-colors duration-300 ${
            scale > 1
              ? isDragging
                ? 'cursor-grabbing'
                : 'cursor-grab'
              : 'cursor-zoom-in'
          }`}
        >
          <div
            className="w-full h-full origin-center transition-transform duration-150 ease-out"
            style={{
              transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${scale})`,
              transitionDuration: isDragging ? '0ms' : '180ms',
            }}
          >
            <ProductVisual
              src={activeSrc}
              alt={customAlt || `${product.name} — ${side === 'front' ? 'Front' : 'Back'} Zoom`}
              title={product.name}
              variant={isEditorialCustom ? 'photo' : product.visualVariant}
              side={isEditorialCustom ? 'front' : side}
              colorName={colorName}
              loading="eager"
              imageClassName={`object-cover ${product.imagePosition || 'object-center'}`}
              disableHoverZoom
            />
          </div>
        </div>
      </div>

      {/* Bottom Gesture Hint */}
      <div className="px-3 sm:px-4 py-2.5 sm:py-3 text-center border-t border-theme-border bg-theme-surface transition-colors duration-300">
        <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.18em] text-theme-muted">
          <span className="sm:hidden">Tap or pinch to zoom · Drag to pan</span>
          <span className="hidden sm:inline">Click or pinch to zoom · Drag to pan when zoomed · Press ESC to close</span>
        </p>
      </div>
    </div>
  );
}
