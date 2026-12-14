import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  priority = false,
  fallbackTitle,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);
  const cropScreenshotEdges = src.includes('18.00.') || src.includes('18.01.');

  return (
    <div className={`relative overflow-hidden bg-[#063F3A] ${containerClassName}`}>
      {!hasError ? (
        <div className={cropScreenshotEdges ? 'w-full h-full scale-[1.09]' : 'w-full h-full'}>
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={className}
          />
        </div>
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-washi-dark text-[#E8E2D5]">
          <UtensilsCrossed className="w-7 h-7 mb-2 opacity-70" aria-hidden="true" />
          <span className="text-sm font-medium tracking-wide">
            {fallbackTitle || alt}
          </span>
        </div>
      )}
    </div>
  );
}
