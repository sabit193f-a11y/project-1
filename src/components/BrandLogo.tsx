import { BRAND_INFO } from '../data/brand';

interface BrandLogoProps {
  tone?: 'dark' | 'light';
  variant?: 'compact' | 'full';
  className?: string;
}

/**
 * Renders the pre-optimized transparent TWINS FASHION logo WebP assets
 * cleanly on both dark and light surfaces without main-thread canvas processing.
 */
export function BrandLogo({
  tone = 'dark',
  variant = 'compact',
  className = '',
}: BrandLogoProps) {
  const logoSrc = tone === 'dark' ? BRAND_INFO.logoSrc : BRAND_INFO.logoLightSrc;

  if (variant === 'full') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <img
          src={logoSrc}
          alt="TWINS FASHION official deer emblem and wordmark"
          width={512}
          height={512}
          decoding="async"
          referrerPolicy="no-referrer"
          className="object-contain select-none"
        />
      </div>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2 lg:gap-2.5 shrink-0 ${className}`}>
      <span className="relative h-9 w-9 md:h-9 md:w-9 lg:h-10 lg:w-10 shrink-0 overflow-hidden flex items-center justify-center">
        <img
          src={logoSrc}
          alt="TWINS FASHION emblem"
          width={512}
          height={512}
          decoding="async"
          referrerPolicy="no-referrer"
          className="h-full w-full object-contain scale-[1.28] select-none"
        />
      </span>
      <span
        className={`font-display text-xs sm:text-sm lg:text-base font-bold tracking-[0.14em] lg:tracking-[0.22em] whitespace-nowrap ${
          tone === 'dark' ? 'text-white' : 'text-[#080808]'
        }`}
      >
        TWINS FASHION
      </span>
    </span>
  );
}
