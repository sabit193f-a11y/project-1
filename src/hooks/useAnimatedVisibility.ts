import { useEffect, useState } from 'react';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Keeps an overlay/drawer/modal/dropdown mounted long enough for its exit
 * animation to complete before unmounting from the DOM.
 */
export function useAnimatedVisibility(isOpen: boolean, exitDurationMs = 220) {
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      setIsClosing(false);
      return;
    }

    if (!shouldRender) return;

    if (prefersReducedMotion() || exitDurationMs <= 0) {
      setIsClosing(false);
      setShouldRender(false);
      return;
    }

    setIsClosing(true);
    const timer = window.setTimeout(() => {
      setIsClosing(false);
      setShouldRender(false);
    }, exitDurationMs);

    return () => window.clearTimeout(timer);
  }, [isOpen, exitDurationMs, shouldRender]);

  return { shouldRender, isClosing };
}
