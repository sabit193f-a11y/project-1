import { useEffect, useState } from 'react';
import { BRAND_INFO } from '../data/brand';

interface BrandLogoProps {
  tone?: 'dark' | 'light';
  variant?: 'compact' | 'full';
  className?: string;
}

const processedLogoCache: Partial<Record<'dark' | 'light', string>> = {};

function createTransparentLogoDataUrl(
  img: HTMLImageElement,
  tone: 'dark' | 'light'
): string | null {
  try {
    const width = img.naturalWidth || img.width;
    const height = img.naturalHeight || img.height;
    if (!width || !height) return null;

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.drawImage(img, 0, 0, width, height);
    const imageData = ctx.getImageData(0, 0, width, height);
    const data = imageData.data;

    const targetR = tone === 'dark' ? 255 : 8;
    const targetG = tone === 'dark' ? 255 : 8;
    const targetB = tone === 'dark' ? 255 : 8;

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const luminance = 0.299 * r + 0.587 * g + 0.114 * b;

      // Preserve original silhouette smoothly while turning white backdrop fully transparent
      if (luminance > 235) {
        data[i + 3] = 0;
      } else {
        const inkStrength = Math.min(1, Math.max(0, (235 - luminance) / 180));
        data[i] = targetR;
        data[i + 1] = targetG;
        data[i + 2] = targetB;
        data[i + 3] = Math.round(inkStrength * 255);
      }
    }

    ctx.putImageData(imageData, 0, 0);
    return canvas.toDataURL('image/png');
  } catch {
    return null;
  }
}

function useTransparentLogo(tone: 'dark' | 'light'): string {
  const [src, setSrc] = useState<string>(
    () => processedLogoCache[tone] || BRAND_INFO.logoSrc
  );

  useEffect(() => {
    if (processedLogoCache[tone]) {
      setSrc(processedLogoCache[tone]!);
      return;
    }

    let cancelled = false;
    const img = new Image();
    img.src = BRAND_INFO.logoSrc;
    img.onload = () => {
      if (cancelled) return;
      const result = createTransparentLogoDataUrl(img, tone);
      if (result) {
        processedLogoCache[tone] = result;
        setSrc(result);
      }
    };

    return () => {
      cancelled = true;
    };
  }, [tone]);

  return src;
}

/**
 * Renders the official uploaded TWINS FASHION logo without distortion
 * and with clean transparent background on both dark and light surfaces.
 */
export function BrandLogo({
  tone = 'dark',
  variant = 'compact',
  className = '',
}: BrandLogoProps) {
  const logoSrc = useTransparentLogo(tone);
  const isProcessed = Boolean(processedLogoCache[tone] && logoSrc !== BRAND_INFO.logoSrc);
  const fallbackFilterClass = isProcessed
    ? ''
    : tone === 'dark'
    ? 'invert mix-blend-screen'
    : 'mix-blend-multiply';

  if (variant === 'full') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <img
          src={logoSrc}
          alt="TWINS FASHION official deer emblem and wordmark"
          referrerPolicy="no-referrer"
          className={`object-contain select-none ${fallbackFilterClass}`}
        />
      </div>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      <span className="relative h-10 w-10 shrink-0 overflow-hidden flex items-center justify-center">
        <img
          src={logoSrc}
          alt="TWINS FASHION emblem"
          referrerPolicy="no-referrer"
          className={`h-full w-full object-contain scale-[1.28] select-none ${fallbackFilterClass}`}
        />
      </span>
      <span
        className={`font-display text-sm sm:text-base font-bold tracking-[0.22em] whitespace-nowrap ${
          tone === 'dark' ? 'text-white' : 'text-[#080808]'
        }`}
      >
        TWINS FASHION
      </span>
    </span>
  );
}
