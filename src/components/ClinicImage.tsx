import {useState} from 'react';
import {Eye} from 'lucide-react';

interface ClinicImageProps {
  src?: string;
  alt: string;
  aspectClassName?: string;
  className?: string;
  imgClassName?: string;
  fallbackLabel?: string;
  priority?: boolean;
}

/**
 * Resilient image wrapper with zero-broken-image CSS fallback.
 */
export function ClinicImage({
  src,
  alt,
  aspectClassName = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
  fallbackLabel = 'Noble Eye Clinic',
  priority = false,
}: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);
  const showFallback = !src || hasError;

  if (showFallback) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#F0F7FA] via-[#F6F9FB] to-[#E6EFF5] flex flex-col items-center justify-center p-6 text-center ${aspectClassName} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#DAE4EC] bg-white text-[#0E6B8A]">
          <Eye className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="text-sm font-medium text-[#0B2538]">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EEF3F7] ${aspectClassName} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
