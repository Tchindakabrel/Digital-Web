import { useState } from 'react';
import { BookOpen, User } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackType?: 'course' | 'avatar' | 'hero';
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackType = 'course',
  fallbackLabel,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    if (fallbackType === 'avatar') {
      const initials = (fallbackLabel || alt)
        .split(' ')
        .map((part) => part[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();

      return (
        <div
          className={`flex items-center justify-center bg-light-primary-container text-light-on-primary-container font-headline text-label-lg ${className}`}
          aria-label={alt}
        >
          {initials || <User className="w-5 h-5" aria-hidden="true" />}
        </div>
      );
    }

    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-light-secondary-container via-light-surface-container-low to-light-primary-container text-light-secondary p-4 text-center ${className}`}
        aria-label={alt}
      >
        <div className="w-10 h-10 rounded-lg bg-light-surface-container/90 border border-light-outline-variant flex items-center justify-center text-light-primary">
          <BookOpen className="w-5 h-5" aria-hidden="true" />
        </div>
        {fallbackLabel && (
          <span className="font-headline text-label-lg text-light-on-surface line-clamp-1">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
