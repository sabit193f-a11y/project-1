import { useEffect } from 'react';

/**
 * Identifies whether a DOM event target belongs to protected storefront imagery
 * (product photos, editorial/banner photography, brand emblems, or custom garment SVGs).
 * Right-click and drag blocking are strictly scoped to these targets so normal
 * page context menus, text copying, links, and form inputs stay unaffected.
 */
export function isProtectedMediaElement(target: EventTarget | null): boolean {
  if (!target || typeof (target as Element).closest !== 'function') {
    return false;
  }
  return Boolean(
    (target as Element).closest('img, svg[role="img"], [data-protected-media="true"]')
  );
}

export function useContentProtection() {
  useEffect(() => {
    const handleDragStart = (event: DragEvent) => {
      if (isProtectedMediaElement(event.target)) {
        event.preventDefault();
      }
    };

    const handleContextMenu = (event: MouseEvent) => {
      if (isProtectedMediaElement(event.target)) {
        event.preventDefault();
      }
    };

    document.addEventListener('dragstart', handleDragStart);
    document.addEventListener('contextmenu', handleContextMenu);

    return () => {
      document.removeEventListener('dragstart', handleDragStart);
      document.removeEventListener('contextmenu', handleContextMenu);
    };
  }, []);
}
