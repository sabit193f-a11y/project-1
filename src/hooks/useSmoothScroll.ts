import { useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';

interface UseSmoothScrollOptions {
  paused: boolean;
  resizeKey: string;
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

const MOBILE_SCROLL_MEDIA_QUERY =
  '(max-width: 767px), (hover: none) and (pointer: coarse) and (max-width: 1023px)';

function isMobileScrollViewport(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia(MOBILE_SCROLL_MEDIA_QUERY).matches;
}

/**
 * Provides lightweight, continuous cinematic smooth scrolling via Lenis:
 * - Desktop: wheel/trackpad momentum (syncTouch disabled, unchanged).
 * - Mobile (<768px / touch phones): syncTouch momentum & inertia while
 *   protecting horizontal strips, modals, drawers, and prefers-reduced-motion.
 */
export function useSmoothScroll({ paused, resizeKey }: UseSmoothScrollOptions) {
  const lenisRef = useRef<Lenis | null>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const motionQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    const mobileQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia(MOBILE_SCROLL_MEDIA_QUERY)
        : null;

    const destroyLenis = () => {
      if (!lenisRef.current) return;
      lenisRef.current.destroy();
      lenisRef.current = null;
    };

    const initLenis = () => {
      if (motionQuery?.matches || lenisRef.current) return;

      const isMobile = isMobileScrollViewport();

      const instance = new Lenis({
        autoRaf: true,
        lerp: 0.09,
        wheelMultiplier: 1,
        smoothWheel: true,
        syncTouch: isMobile,
        ...(isMobile
          ? {
              syncTouchLerp: 0.075,
              touchInertiaExponent: 1.85,
              touchMultiplier: 1,
            }
          : {}),
        allowNestedScroll: true,
        stopInertiaOnNavigate: true,
        respectReducedMotion: true,
        prevent: (node) =>
          Boolean(
            node.closest(
              '[role="dialog"], [data-lenis-prevent], [data-lenis-prevent-touch], textarea, select, input[type="range"]'
            )
          ),
      });

      if (pausedRef.current) {
        instance.stop();
      }

      lenisRef.current = instance;
    };

    initLenis();

    const handleMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        destroyLenis();
      } else {
        initLenis();
      }
    };

    const handleViewportModeChange = () => {
      destroyLenis();
      initLenis();
    };

    motionQuery?.addEventListener('change', handleMotionChange);
    mobileQuery?.addEventListener('change', handleViewportModeChange);

    return () => {
      motionQuery?.removeEventListener('change', handleMotionChange);
      mobileQuery?.removeEventListener('change', handleViewportModeChange);
      destroyLenis();
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (paused) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [paused]);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    const rafId = window.requestAnimationFrame(() => {
      lenis.resize();
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [resizeKey]);

  const scrollToTop = useCallback((immediate = false) => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(0, { immediate, force: true });
      return;
    }
    window.scrollTo({
      top: 0,
      behavior: immediate || prefersReducedMotion() ? 'auto' : 'smooth',
    });
  }, []);

  const scrollByOffset = useCallback((deltaY: number) => {
    const lenis = lenisRef.current;
    if (lenis) {
      const target = Math.max(0, Math.min(lenis.limit, lenis.scroll + deltaY));
      lenis.scrollTo(target, { immediate: prefersReducedMotion(), force: true });
      return;
    }
    window.scrollBy({
      top: deltaY,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  }, []);

  return { scrollToTop, scrollByOffset };
}
