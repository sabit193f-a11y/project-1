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

/**
 * Provides lightweight, continuous cinematic smooth scrolling via Lenis
 * with subtle wheel/trackpad momentum while preserving native mobile touch
 * physics, sticky layouts, modal scroll isolation, and prefers-reduced-motion.
 */
export function useSmoothScroll({ paused, resizeKey }: UseSmoothScrollOptions) {
  const lenisRef = useRef<Lenis | null>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;

    const initLenis = () => {
      if (mediaQuery?.matches || lenisRef.current) return;

      const instance = new Lenis({
        autoRaf: true,
        lerp: 0.09,
        wheelMultiplier: 1,
        smoothWheel: true,
        syncTouch: false,
        allowNestedScroll: true,
        stopInertiaOnNavigate: true,
        respectReducedMotion: true,
        prevent: (node) =>
          Boolean(
            node.closest(
              '[role="dialog"], [data-lenis-prevent], textarea, select'
            )
          ),
      });

      if (pausedRef.current) {
        instance.stop();
      }

      lenisRef.current = instance;
    };

    const destroyLenis = () => {
      if (!lenisRef.current) return;
      lenisRef.current.destroy();
      lenisRef.current = null;
    };

    initLenis();

    const handleMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        destroyLenis();
      } else {
        initLenis();
      }
    };

    mediaQuery?.addEventListener('change', handleMotionChange);

    return () => {
      mediaQuery?.removeEventListener('change', handleMotionChange);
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

  return { scrollToTop };
}
