import { BRAND_INFO } from '../data/brand';
import { useStore } from '../context/StoreContext';

interface BrandLogoProps {
  tone?: 'auto' | 'dark' | 'light';
  variant?: 'compact' | 'full';
  className?: string;
}

/**
 * Renders the pre-optimized transparent TWINS FASHION logo WebP assets
 * cleanly on both dark and light surfaces without main-thread canvas processing.
 */
export function BrandLogo({
  tone = 'auto',
  variant = 'compact',
  className = '',
}: BrandLogoProps) {
  const { theme } = useStore();
  const resolvedTone = tone === 'auto' ? (theme === 'dark' ? 'dark' : 'light') : tone;
  const logoSrc = resolvedTone === 'dark' ? BRAND_INFO.logoSrc : BRAND_INFO.logoLightSrc;

  if (variant === 'full') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <img
          src={logoSrc}
          alt="TWINS FASHION official deer emblem and wordmark"
          width={512}
          height={512}
          decoding="async"
          draggable={false}
          data-protected-media="true"
          referrerPolicy="no-referrer"
          className="object-contain select-none transition-opacity duration-300"
        />
      </div>
    );
  }

  return (
    <span className={`inline-flex items-center gap-1 sm:gap-2 lg:gap-2.5 shrink-0 ${className}`}>
      <span className="relative h-6 w-6 sm:h-9 sm:w-9 lg:h-10 lg:w-10 shrink-0 overflow-hidden flex items-center justify-center">
        <img
          src={logoSrc}
          alt="TWINS FASHION emblem"
          width={512}
          height={512}
          decoding="async"
          draggable={false}
          data-protected-media="true"
          referrerPolicy="no-referrer"
          className="h-full w-full object-contain scale-[1.28] select-none transition-opacity duration-300"
        />
      </span>
      <span
        className={`font-display text-[10.5px] sm:text-sm lg:text-base font-bold tracking-[0.05em] sm:tracking-[0.14em] lg:tracking-[0.22em] whitespace-nowrap transition-colors duration-300 ${
          tone === 'auto'
            ? 'text-theme-text'
            : resolvedTone === 'dark'
              ? 'text-white'
              : 'text-[#080808]'
        }`}
      >
        TWINS FASHION
      </span>
    </span>
  );
}
