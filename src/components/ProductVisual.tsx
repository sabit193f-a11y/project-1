import { useState } from 'react';
import { Shirt } from 'lucide-react';
import { VisualVariant } from '../types';

interface ProductVisualProps {
  src: string;
  alt: string;
  title: string;
  variant?: VisualVariant;
  className?: string;
}

export function ProductVisual({
  src,
  alt,
  title,
  variant = 'photo',
  className = '',
}: ProductVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (variant === 'studio-overshirt') {
    return (
      <div className={`relative w-full h-full bg-[#ECEAE4] flex items-center justify-center overflow-hidden ${className}`}>
        <svg
          viewBox="0 0 400 400"
          className="w-[84%] h-[84%] drop-shadow-[0_18px_28px_rgba(0,0,0,0.16)]"
          role="img"
          aria-label={alt}
        >
          <defs>
            <radialGradient id="overshirtCloth" cx="42%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#7A7871" />
              <stop offset="55%" stopColor="#5B5953" />
              <stop offset="100%" stopColor="#3E3D39" />
            </radialGradient>
            <linearGradient id="overshirtSleeve" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#56544F" />
              <stop offset="100%" stopColor="#363531" />
            </linearGradient>
          </defs>
          <ellipse cx="200" cy="342" rx="112" ry="12" fill="rgba(0,0,0,0.08)" />
          <path d="M126 88 L46 142 L68 292 L106 286 L108 164 Z" fill="url(#overshirtSleeve)" />
          <path d="M274 88 L354 142 L332 292 L294 286 L292 164 Z" fill="url(#overshirtSleeve)" />
          <path d="M68 292 L106 286 L109 306 L72 312 Z" fill="#353430" />
          <path d="M332 292 L294 286 L291 306 L328 312 Z" fill="#353430" />
          <path
            d="M126 86 Q162 72 200 72 Q238 72 274 86 L294 162 L294 334 Q200 342 106 334 L106 162 Z"
            fill="url(#overshirtCloth)"
          />
          <path d="M164 68 L200 104 L152 114 L144 82 Z" fill="#706E67" stroke="#363532" strokeWidth="1.2" />
          <path d="M236 68 L200 104 L248 114 L256 82 Z" fill="#686660" stroke="#363532" strokeWidth="1.2" />
          <path d="M164 68 Q200 84 236 68 Q200 62 164 68 Z" fill="#2E2D2A" />
          <rect x="194" y="102" width="12" height="234" fill="#464540" opacity="0.75" />
          {[126, 166, 206, 246, 286, 322].map((cy) => (
            <circle key={cy} cx="200" cy={cy} r="3.4" fill="#1F1F1D" />
          ))}
          <path
            d="M226 144 H268 V192 Q247 198 226 192 Z"
            fill="#5C5A54"
            stroke="#3B3A36"
            strokeWidth="1.2"
          />
          <line x1="226" y1="156" x2="268" y2="156" stroke="#3B3A36" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  if (variant === 'studio-polo') {
    return (
      <div className={`relative w-full h-full bg-[#ECEAE4] flex items-center justify-center overflow-hidden ${className}`}>
        <svg
          viewBox="0 0 400 400"
          className="w-[84%] h-[84%] drop-shadow-[0_18px_28px_rgba(0,0,0,0.16)]"
          role="img"
          aria-label={alt}
        >
          <defs>
            <radialGradient id="poloCloth" cx="42%" cy="30%" r="72%">
              <stop offset="0%" stopColor="#343434" />
              <stop offset="55%" stopColor="#1D1D1D" />
              <stop offset="100%" stopColor="#101010" />
            </radialGradient>
          </defs>
          <ellipse cx="200" cy="342" rx="108" ry="12" fill="rgba(0,0,0,0.09)" />
          <path d="M124 88 L46 138 L74 206 L116 176 Z" fill="#181818" />
          <path d="M276 88 L354 138 L326 206 L284 176 Z" fill="#161616" />
          <path d="M74 206 L116 176 L120 184 L78 214 Z" fill="#2D2D2D" />
          <path d="M326 206 L284 176 L280 184 L322 214 Z" fill="#2A2A2A" />
          <path
            d="M124 88 Q162 74 200 74 Q238 74 276 88 L286 176 L284 334 H116 L114 176 Z"
            fill="url(#poloCloth)"
          />
          <path d="M160 66 L200 106 L146 112 L138 82 Z" fill="#2C2C2C" stroke="#111111" strokeWidth="1.2" />
          <path d="M240 66 L200 106 L254 112 L262 82 Z" fill="#262626" stroke="#111111" strokeWidth="1.2" />
          <path d="M160 66 Q200 84 240 66 Q200 58 160 66 Z" fill="#121212" />
          <rect x="193" y="102" width="14" height="62" fill="#242424" stroke="#111111" strokeWidth="1" />
          <circle cx="200" cy="124" r="3.4" fill="#4A4A4A" />
          <circle cx="200" cy="148" r="3.4" fill="#4A4A4A" />
          <line x1="116" y1="322" x2="284" y2="322" stroke="#363636" strokeWidth="1.2" strokeDasharray="3 2" />
        </svg>
      </div>
    );
  }

  if (imgFailed) {
    return (
      <div
        className={`w-full h-full bg-[#ECEAE4] flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <Shirt className="h-10 w-10 text-[#777777] mb-3" strokeWidth={1.3} />
        <span className="font-display text-sm font-semibold text-[#080808] tracking-wide">
          {title}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full bg-[#ECEAE4] overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
      />
      {variant === 'graphic-tee' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="mt-4 flex flex-col items-center text-center px-3 py-2 border border-white/35 bg-black/15">
            <span className="font-display text-[11px] sm:text-xs font-extrabold tracking-[0.28em] text-[#F5F4F1] leading-none">
              TWINS
            </span>
            <span className="mt-1 font-mono text-[8px] tracking-[0.24em] text-neutral-300 leading-none">
              CULTURE / 01
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
