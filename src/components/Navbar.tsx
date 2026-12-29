import { useState } from 'react';
import { Menu, X, GraduationCap } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { UserAccount } from '../types';

interface NavbarProps {
  user: UserAccount | null;
  enrollmentCount: number;
  onOpenAuth: (mode: 'connexion' | 'inscription') => void;
  onOpenSpace: () => void;
}

const NAV_LINKS = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#formations', label: 'Formations' },
  { href: '#pourquoi', label: 'À propos' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ user, enrollmentCount, onOpenAuth, onOpenSpace }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleCloseMobile = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-light-surface-container border-b border-light-outline-variant">
      <div className="max-w-[1200px] mx-auto px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
        <BrandLogo variant="header" />

        <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-gutter-xl">
          {NAV_LINKS.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              className={`font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:text-light-primary ${
                index === 0 ? 'text-light-on-surface' : 'text-light-on-surface-variant'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-gutter-sm shrink-0">
          {user ? (
            <button
              type="button"
              onClick={onOpenSpace}
              className="inline-flex items-center justify-center gap-2 px-gutter-md py-2.5 rounded-md bg-light-primary text-light-on-primary font-body text-label-lg hover:opacity-90 active:scale-95 transition-all duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Mon espace</span>
              {enrollmentCount > 0 && (
                <span className="font-mono text-label-sm bg-white/20 px-1.5 py-0.5 rounded-sm tabular-nums">
                  {enrollmentCount}
                </span>
              )}
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onOpenAuth('connexion')}
                className="inline-flex items-center justify-center px-gutter-md py-2.5 rounded-md bg-light-surface-container text-light-on-surface border border-light-outline-variant font-body text-label-lg hover:bg-light-surface-container-low active:scale-95 transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
              >
                Connexion
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('inscription')}
                className="inline-flex items-center justify-center px-gutter-md py-2.5 rounded-md bg-light-primary text-light-on-primary font-body text-label-lg hover:opacity-90 active:scale-95 transition-transform duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
              >
                S&apos;inscrire
              </button>
            </>
          )}
        </div>

        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Fermer le menu de navigation' : 'Ouvrir le menu de navigation'}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md bg-light-surface-container text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change cursor-pointer"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="md:hidden border-t border-light-outline-variant bg-light-surface-container px-page-margin py-gutter-lg"
        >
          <nav aria-label="Navigation mobile" className="flex flex-col gap-gutter-md mb-gutter-lg">
            {NAV_LINKS.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleCloseMobile}
                className={`font-body text-title-md py-1 ${
                  index === 0 ? 'text-light-on-surface' : 'text-light-on-surface-variant'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {user ? (
            <button
              type="button"
              onClick={() => {
                handleCloseMobile();
                onOpenSpace();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-gutter-md py-2.5 rounded-md bg-light-primary text-light-on-primary font-body text-label-lg cursor-pointer"
            >
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              <span>Mon espace ({enrollmentCount})</span>
            </button>
          ) : (
            <div className="grid grid-cols-2 gap-gutter-sm pt-gutter-md border-t border-light-outline-variant">
              <button
                type="button"
                onClick={() => {
                  handleCloseMobile();
                  onOpenAuth('connexion');
                }}
                className="inline-flex items-center justify-center px-gutter-md py-2.5 rounded-md bg-light-surface-container text-light-on-surface border border-light-outline-variant font-body text-label-lg cursor-pointer"
              >
                Connexion
              </button>
              <button
                type="button"
                onClick={() => {
                  handleCloseMobile();
                  onOpenAuth('inscription');
                }}
                className="inline-flex items-center justify-center px-gutter-md py-2.5 rounded-md bg-light-primary text-light-on-primary font-body text-label-lg cursor-pointer"
              >
                S&apos;inscrire
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
