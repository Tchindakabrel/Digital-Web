import { BrandLogo } from './BrandLogo';
import { Course } from '../types';

interface FooterProps {
  featuredCourses: Course[];
  onSelectCourse: (course: Course) => void;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
  onSocialClick: (network: string) => void;
}

export function Footer({
  featuredCourses,
  onSelectCourse,
  onOpenLegal,
  onSocialClick,
}: FooterProps) {
  return (
    <footer id="contact" className="bg-light-secondary text-light-on-secondary pt-16 pb-10">
      <div className="max-w-[1200px] mx-auto px-page-margin">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-12 border-b border-white/15">
          <div className="md:col-span-4 flex flex-col gap-gutter-md">
            <BrandLogo variant="footer" />
            <p className="font-body text-body-md text-white/75 max-w-xs text-pretty">
              La plateforme d&apos;apprentissage numérique dédiée à l&apos;acquisition de compétences
              concrètes et certifiantes.
            </p>
          </div>

          <div className="md:col-span-2 flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-md text-light-on-secondary mb-1">Navigation</h3>
            <a
              href="#accueil"
              className="font-body text-body-md text-white/75 hover:text-light-on-secondary transition-colors"
            >
              Accueil
            </a>
            <a
              href="#formations"
              className="font-body text-body-md text-white/75 hover:text-light-on-secondary transition-colors"
            >
              Formations
            </a>
            <a
              href="#pourquoi"
              className="font-body text-body-md text-white/75 hover:text-light-on-secondary transition-colors"
            >
              À propos
            </a>
            <a
              href="#statistiques"
              className="font-body text-body-md text-white/75 hover:text-light-on-secondary transition-colors"
            >
              Témoignages
            </a>
          </div>

          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-md text-light-on-secondary mb-1">
              Formations clés
            </h3>
            {featuredCourses.map((course) => (
              <button
                key={course.id}
                type="button"
                onClick={() => onSelectCourse(course)}
                className="text-left font-body text-body-md text-white/75 hover:text-light-on-secondary transition-colors cursor-pointer"
              >
                {course.id === 'infographie' ? 'Infographie & Design' : course.title}
              </button>
            ))}
          </div>

          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-md text-light-on-secondary mb-1">Contact</h3>
            <a
              href="mailto:contact@eddigital-learnhub.com"
              className="font-body text-body-md text-white/75 hover:text-light-on-secondary transition-colors"
            >
              contact@eddigital-learnhub.com
            </a>
            <a
              href="tel:+221338004510"
              className="font-body text-body-md text-white/75 hover:text-light-on-secondary transition-colors tabular-nums"
            >
              +221 33 800 45 10
            </a>
            <div className="flex items-center gap-gutter-sm pt-gutter-sm">
              <button
                type="button"
                aria-label="LinkedIn EdDigital"
                onClick={() => onSocialClick('LinkedIn')}
                className="w-9 h-9 rounded-md bg-white/10 hover:bg-light-primary flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Facebook EdDigital"
                onClick={() => onSocialClick('Facebook')}
                className="w-9 h-9 rounded-md bg-white/10 hover:bg-light-primary flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="YouTube EdDigital"
                onClick={() => onSocialClick('YouTube')}
                className="w-9 h-9 rounded-md bg-white/10 hover:bg-light-primary flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73z" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <p className="font-body text-label-sm text-white/65">
            © 2026 EdDigital LearnHub. Tous droits réservés.
          </p>
          <div className="flex items-center gap-gutter-lg">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="font-body text-label-sm text-white/65 hover:text-light-on-secondary transition-colors cursor-pointer"
            >
              Confidentialité
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="font-body text-label-sm text-white/65 hover:text-light-on-secondary transition-colors cursor-pointer"
            >
              Conditions d&apos;utilisation
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
