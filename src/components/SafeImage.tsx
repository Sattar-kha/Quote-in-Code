import { useState } from 'react';
import { GeometricPatternCover } from './BrandGraphics';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackVariant?: 'navy-arcs' | 'blue-lattice' | 'slate-modules';
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackVariant = 'blue-lattice',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <GeometricPatternCover variant={fallbackVariant} className="w-full h-full" />;
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
