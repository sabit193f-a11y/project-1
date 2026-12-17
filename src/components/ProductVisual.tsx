import { useEffect, useId, useState } from 'react';
import { Shirt } from 'lucide-react';
import { PreviewSide, VisualVariant } from '../types';

interface ProductVisualProps {
  src: string;
  alt: string;
  title: string;
  variant?: VisualVariant;
  side?: PreviewSide;
  colorName?: string;
  disableHoverZoom?: boolean;
  loading?: 'lazy' | 'eager';
  className?: string;
  imageClassName?: string;
}

export function ProductVisual({
  src,
  alt,
  title,
  variant = 'photo',
  side = 'front',
  colorName,
  disableHoverZoom = false,
  loading = 'lazy',
  className = '',
  imageClassName = 'object-cover',
}: ProductVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const uid = useId().replace(/:/g, '');

  useEffect(() => {
    setImgFailed(false);
  }, [src, side, colorName]);

  if (variant === 'studio-overshirt') {
    const isStone = colorName === 'Warm Stone';
    const palette = isStone
      ? {
          backCloth: ['#D8D2C6', '#B9B3A5', '#969082'],
          backSleeve: ['#B5AFA2', '#8E887B'],
          backCuff: '#868073',
          backCollar: '#CCC6B9',
          frontCloth: ['#DDD7CB', '#BEB8AA', '#9B9587'],
          frontSleeve: ['#BAB4A7', '#928C7F'],
          frontCuff: '#8A8477',
          collarLeft: '#D4CEC2',
          collarRight: '#C8C2B6',
          throat: '#7E786C',
          placket: '#A8A294',
          button: '#3A3834',
          pocket: '#BEB8AA',
          seam: '#7E786C',
          pleat: '#A8A294',
        }
      : {
          backCloth: ['#75736C', '#585650', '#3B3A36'],
          backSleeve: ['#52504B', '#34332F'],
          backCuff: '#32312D',
          backCollar: '#62605A',
          frontCloth: ['#7A7871', '#5B5953', '#3E3D39'],
          frontSleeve: ['#56544F', '#363531'],
          frontCuff: '#353430',
          collarLeft: '#706E67',
          collarRight: '#686660',
          throat: '#2E2D2A',
          placket: '#464540',
          button: '#1F1F1D',
          pocket: '#5C5A54',
          seam: '#363532',
          pleat: '#4C4A45',
        };

    const clothBackId = `overshirtClothBack-${uid}`;
    const sleeveBackId = `overshirtSleeveBack-${uid}`;
    const clothFrontId = `overshirtCloth-${uid}`;
    const sleeveFrontId = `overshirtSleeve-${uid}`;

    if (side === 'back') {
      return (
        <div
          data-protected-media="true"
          className={`relative w-full h-full bg-theme-studio-svg flex items-center justify-center overflow-hidden transition-colors duration-300 ${className}`}
        >
          <svg
            viewBox="0 0 400 400"
            className="w-[84%] h-[84%] drop-shadow-[0_18px_28px_rgba(0,0,0,0.16)]"
            role="img"
            aria-label={alt}
          >
            <defs>
              <radialGradient id={clothBackId} cx="54%" cy="32%" r="70%">
                <stop offset="0%" stopColor={palette.backCloth[0]} />
                <stop offset="55%" stopColor={palette.backCloth[1]} />
                <stop offset="100%" stopColor={palette.backCloth[2]} />
              </radialGradient>
              <linearGradient id={sleeveBackId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={palette.backSleeve[0]} />
                <stop offset="100%" stopColor={palette.backSleeve[1]} />
              </linearGradient>
            </defs>
            <ellipse cx="200" cy="342" rx="112" ry="12" fill="rgba(0,0,0,0.08)" />
            <path d="M126 88 L46 142 L68 292 L106 286 L108 164 Z" fill={`url(#${sleeveBackId})`} />
            <path d="M274 88 L354 142 L332 292 L294 286 L292 164 Z" fill={`url(#${sleeveBackId})`} />
            <path d="M68 292 L106 286 L109 306 L72 312 Z" fill={palette.backCuff} />
            <path d="M332 292 L294 286 L291 306 L328 312 Z" fill={palette.backCuff} />
            <path
              d="M126 86 Q162 72 200 70 Q238 72 274 86 L294 162 L294 334 Q200 342 106 334 L106 162 Z"
              fill={`url(#${clothBackId})`}
            />
            <path
              d="M158 72 Q200 62 242 72 L248 86 Q200 78 152 86 Z"
              fill={palette.backCollar}
              stroke={palette.seam}
              strokeWidth="1.2"
            />
            <path
              d="M118 122 Q200 128 282 122"
              fill="none"
              stroke={palette.seam}
              strokeWidth="1.3"
            />
            <rect x="193" y="124" width="14" height="40" fill={palette.pleat} opacity="0.65" />
            <line x1="193" y1="124" x2="193" y2="210" stroke={palette.seam} strokeWidth="0.9" opacity="0.55" />
            <line x1="207" y1="124" x2="207" y2="210" stroke={palette.seam} strokeWidth="0.9" opacity="0.55" />
            <path
              d="M108 324 Q200 332 292 324"
              fill="none"
              stroke={palette.seam}
              strokeWidth="1"
              strokeDasharray="3 2"
            />
          </svg>
        </div>
      );
    }

    return (
      <div
        data-protected-media="true"
        className={`relative w-full h-full bg-theme-studio-svg flex items-center justify-center overflow-hidden transition-colors duration-300 ${className}`}
      >
        <svg
          viewBox="0 0 400 400"
          className="w-[84%] h-[84%] drop-shadow-[0_18px_28px_rgba(0,0,0,0.16)]"
          role="img"
          aria-label={alt}
        >
          <defs>
            <radialGradient id={clothFrontId} cx="42%" cy="32%" r="68%">
              <stop offset="0%" stopColor={palette.frontCloth[0]} />
              <stop offset="55%" stopColor={palette.frontCloth[1]} />
              <stop offset="100%" stopColor={palette.frontCloth[2]} />
            </radialGradient>
            <linearGradient id={sleeveFrontId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={palette.frontSleeve[0]} />
              <stop offset="100%" stopColor={palette.frontSleeve[1]} />
            </linearGradient>
          </defs>
          <ellipse cx="200" cy="342" rx="112" ry="12" fill="rgba(0,0,0,0.08)" />
          <path d="M126 88 L46 142 L68 292 L106 286 L108 164 Z" fill={`url(#${sleeveFrontId})`} />
          <path d="M274 88 L354 142 L332 292 L294 286 L292 164 Z" fill={`url(#${sleeveFrontId})`} />
          <path d="M68 292 L106 286 L109 306 L72 312 Z" fill={palette.frontCuff} />
          <path d="M332 292 L294 286 L291 306 L328 312 Z" fill={palette.frontCuff} />
          <path
            d="M126 86 Q162 72 200 72 Q238 72 274 86 L294 162 L294 334 Q200 342 106 334 L106 162 Z"
            fill={`url(#${clothFrontId})`}
          />
          <path d="M164 68 L200 104 L152 114 L144 82 Z" fill={palette.collarLeft} stroke={palette.seam} strokeWidth="1.2" />
          <path d="M236 68 L200 104 L248 114 L256 82 Z" fill={palette.collarRight} stroke={palette.seam} strokeWidth="1.2" />
          <path d="M164 68 Q200 84 236 68 Q200 62 164 68 Z" fill={palette.throat} />
          <rect x="194" y="102" width="12" height="234" fill={palette.placket} opacity="0.75" />
          {[126, 166, 206, 246, 286, 322].map((cy) => (
            <circle key={cy} cx="200" cy={cy} r="3.4" fill={palette.button} />
          ))}
          <path
            d="M226 144 H268 V192 Q247 198 226 192 Z"
            fill={palette.pocket}
            stroke={palette.seam}
            strokeWidth="1.2"
          />
          <line x1="226" y1="156" x2="268" y2="156" stroke={palette.seam} strokeWidth="1" />
        </svg>
      </div>
    );
  }

  if (variant === 'studio-polo') {
    const isIvory = colorName === 'Warm Ivory';
    const palette = isIvory
      ? {
          backCloth: ['#F6F2EA', '#EAE6DC', '#D4CEC2'],
          frontCloth: ['#F8F5EE', '#EAE6DC', '#D5CFC3'],
          sleeveLeft: '#E4DFD4',
          sleeveRight: '#E0DBD0',
          cuffLeft: '#CFC9BC',
          cuffRight: '#CCC6B9',
          collarBack: '#F1EDE3',
          collarLeft: '#F3EFE6',
          collarRight: '#EBE6DC',
          throat: '#C8C2B6',
          placket: '#E5E0D5',
          seam: '#B2ACA0',
          hem: '#BEB8AC',
          button: '#736E64',
        }
      : {
          backCloth: ['#303030', '#1B1B1B', '#0F0F0F'],
          frontCloth: ['#343434', '#1D1D1D', '#101010'],
          sleeveLeft: '#181818',
          sleeveRight: '#161616',
          cuffLeft: '#2D2D2D',
          cuffRight: '#2A2A2A',
          collarBack: '#272727',
          collarLeft: '#2C2C2C',
          collarRight: '#262626',
          throat: '#121212',
          placket: '#242424',
          seam: '#111111',
          hem: '#363636',
          button: '#4A4A4A',
        };

    const poloBackId = `poloClothBack-${uid}`;
    const poloFrontId = `poloCloth-${uid}`;

    if (side === 'back') {
      return (
        <div
          data-protected-media="true"
          className={`relative w-full h-full bg-theme-studio-svg flex items-center justify-center overflow-hidden transition-colors duration-300 ${className}`}
        >
          <svg
            viewBox="0 0 400 400"
            className="w-[84%] h-[84%] drop-shadow-[0_18px_28px_rgba(0,0,0,0.16)]"
            role="img"
            aria-label={alt}
          >
            <defs>
              <radialGradient id={poloBackId} cx="55%" cy="30%" r="72%">
                <stop offset="0%" stopColor={palette.backCloth[0]} />
                <stop offset="55%" stopColor={palette.backCloth[1]} />
                <stop offset="100%" stopColor={palette.backCloth[2]} />
              </radialGradient>
            </defs>
            <ellipse cx="200" cy="342" rx="108" ry="12" fill="rgba(0,0,0,0.09)" />
            <path d="M124 88 L46 138 L74 206 L116 176 Z" fill={palette.sleeveLeft} />
            <path d="M276 88 L354 138 L326 206 L284 176 Z" fill={palette.sleeveRight} />
            <path d="M74 206 L116 176 L120 184 L78 214 Z" fill={palette.cuffLeft} />
            <path d="M326 206 L284 176 L280 184 L322 214 Z" fill={palette.cuffRight} />
            <path
              d="M124 88 Q162 72 200 70 Q238 72 276 88 L286 176 L284 334 H116 L114 176 Z"
              fill={`url(#${poloBackId})`}
            />
            <path
              d="M154 72 Q200 60 246 72 L252 88 Q200 78 148 88 Z"
              fill={palette.collarBack}
              stroke={palette.seam}
              strokeWidth="1.2"
            />
            <path
              d="M122 108 Q200 112 278 108"
              fill="none"
              stroke={palette.seam}
              strokeWidth="1.2"
            />
            <line x1="116" y1="322" x2="284" y2="322" stroke={palette.hem} strokeWidth="1.2" strokeDasharray="3 2" />
          </svg>
        </div>
      );
    }

    return (
      <div
        data-protected-media="true"
        className={`relative w-full h-full bg-theme-studio-svg flex items-center justify-center overflow-hidden transition-colors duration-300 ${className}`}
      >
        <svg
          viewBox="0 0 400 400"
          className="w-[84%] h-[84%] drop-shadow-[0_18px_28px_rgba(0,0,0,0.16)]"
          role="img"
          aria-label={alt}
        >
          <defs>
            <radialGradient id={poloFrontId} cx="42%" cy="30%" r="72%">
              <stop offset="0%" stopColor={palette.frontCloth[0]} />
              <stop offset="55%" stopColor={palette.frontCloth[1]} />
              <stop offset="100%" stopColor={palette.frontCloth[2]} />
            </radialGradient>
          </defs>
          <ellipse cx="200" cy="342" rx="108" ry="12" fill="rgba(0,0,0,0.09)" />
          <path d="M124 88 L46 138 L74 206 L116 176 Z" fill={palette.sleeveLeft} />
          <path d="M276 88 L354 138 L326 206 L284 176 Z" fill={palette.sleeveRight} />
          <path d="M74 206 L116 176 L120 184 L78 214 Z" fill={palette.cuffLeft} />
          <path d="M326 206 L284 176 L280 184 L322 214 Z" fill={palette.cuffRight} />
          <path
            d="M124 88 Q162 74 200 74 Q238 74 276 88 L286 176 L284 334 H116 L114 176 Z"
            fill={`url(#${poloFrontId})`}
          />
          <path d="M160 66 L200 106 L146 112 L138 82 Z" fill={palette.collarLeft} stroke={palette.seam} strokeWidth="1.2" />
          <path d="M240 66 L200 106 L254 112 L262 82 Z" fill={palette.collarRight} stroke={palette.seam} strokeWidth="1.2" />
          <path d="M160 66 Q200 84 240 66 Q200 58 160 66 Z" fill={palette.throat} />
          <rect x="193" y="102" width="14" height="62" fill={palette.placket} stroke={palette.seam} strokeWidth="1" />
          <circle cx="200" cy="124" r="3.4" fill={palette.button} />
          <circle cx="200" cy="148" r="3.4" fill={palette.button} />
          <line x1="116" y1="322" x2="284" y2="322" stroke={palette.hem} strokeWidth="1.2" strokeDasharray="3 2" />
        </svg>
      </div>
    );
  }

  if (!src || imgFailed) {
    return (
      <div
        className={`w-full h-full bg-theme-studio flex flex-col items-center justify-center p-6 text-center transition-colors duration-300 ${className}`}
      >
        <Shirt className="h-10 w-10 text-theme-muted mb-3" strokeWidth={1.3} />
        <span className="font-display text-sm font-semibold text-theme-text tracking-wide">
          {title}
        </span>
        {side === 'back' && (
          <span className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-theme-muted">
            Back view unavailable
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      data-protected-media="true"
      className={`relative w-full h-full bg-theme-studio overflow-hidden transition-colors duration-300 ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        draggable={false}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`w-full h-full ${imageClassName} ${
          disableHoverZoom
            ? ''
            : 'transition-transform duration-500 ease-out group-hover:scale-[1.04]'
        }`}
      />
      {variant === 'graphic-tee' && side === 'front' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="mt-4 flex flex-col items-center text-center px-3 py-2 border border-white/35 bg-black/20">
            <span className="font-display text-[11px] sm:text-xs font-extrabold tracking-[0.28em] text-[#F5F4F1] leading-none">
              TWINS
            </span>
            <span className="mt-1 font-mono text-[8px] tracking-[0.24em] text-neutral-200 leading-none">
              CULTURE / 01
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
