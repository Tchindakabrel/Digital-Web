interface BrandLogoProps {
  variant?: 'header' | 'footer';
}

export function BrandLogo({ variant = 'header' }: BrandLogoProps) {
  if (variant === 'footer') {
    return (
      <div className="flex items-center gap-gutter-sm">
        <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true" className="shrink-0">
          <rect width="36" height="36" rx="10" fill="#2563EB" />
          <path
            d="M10 12.5C10 11.1193 11.1193 10 12.5 10H23.5C24.8807 10 26 11.1193 26 12.5V15H15V17.5H23V20.5H15V23H26V23.5C26 24.8807 24.8807 26 23.5 26H12.5C11.1193 26 10 24.8807 10 23.5V12.5Z"
            fill="#FFFFFF"
          />
          <circle cx="24" cy="12" r="3" fill="#FCA311" />
        </svg>
        <span className="font-headline text-title-lg text-light-on-secondary whitespace-nowrap">
          EdDigital LearnHub
        </span>
      </div>
    );
  }

  return (
    <a
      href="#accueil"
      className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-md"
    >
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true" className="shrink-0">
        <rect width="36" height="36" rx="10" fill="#14213D" />
        <path
          d="M10 12.5C10 11.1193 11.1193 10 12.5 10H23.5C24.8807 10 26 11.1193 26 12.5V15H15V17.5H23V20.5H15V23H26V23.5C26 24.8807 24.8807 26 23.5 26H12.5C11.1193 26 10 24.8807 10 23.5V12.5Z"
          fill="#2563EB"
        />
        <circle cx="24" cy="12" r="3" fill="#FCA311" />
      </svg>
      <div className="flex flex-col leading-none">
        <span className="font-headline text-title-lg text-light-on-surface tracking-tight whitespace-nowrap">
          EdDigital
        </span>
        <span className="font-label text-label-sm text-light-primary whitespace-nowrap">
          LearnHub
        </span>
      </div>
    </a>
  );
}
