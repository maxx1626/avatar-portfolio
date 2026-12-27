import { useState } from 'react';

interface AssetSlotProps {
  src: string;
  alt: string;
  label: string;
  className?: string;
  imgClassName?: string;
  variant?: 'tile' | 'transparent';
  sublabel?: string;
  loading?: 'lazy' | 'eager';
  objectPosition?: string;
}

/**
 * Displays the image at `src` if available in /public/assets/.
 * When missing, gracefully falls back to a clean neutral placeholder of the exact same size.
 */
export function AssetSlot({
  src,
  alt,
  label,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  variant = 'tile',
  sublabel,
  loading = 'lazy',
  objectPosition,
}: AssetSlotProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center text-center select-none ${
          variant === 'transparent'
            ? 'placeholder-transparent'
            : 'placeholder-surface'
        } ${className}`}
      >
        <span className="px-3 text-[11px] md:text-[clamp(10px,0.82vw,13px)] font-medium uppercase tracking-[0.14em] text-[#D7E2EA]/40">
          {label}
        </span>
        {sublabel ? (
          <span className="mt-1 px-3 text-[10px] md:text-[clamp(9px,0.68vw,11px)] font-light tracking-[0.06em] text-[#D7E2EA]/25">
            {sublabel}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      draggable={false}
      style={objectPosition ? { objectPosition } : undefined}
      onError={() => setFailed(true)}
      className={`${imgClassName} ${className}`}
    />
  );
}
