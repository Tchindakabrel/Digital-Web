import { ArrowRight, BadgeCheck, Clock, Sparkles } from 'lucide-react';
import { HERO_IMAGE_URL } from '../data/courses';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  return (
    <section id="accueil" className="py-12 md:py-20">
      <div className="max-w-[1200px] mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div>
            <span
              role="status"
              className="inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-body text-label-sm"
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Plateforme d&apos;apprentissage EdDigital</span>
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            Développez vos compétences, construisez votre avenir.
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            Accédez à des formations numériques pratiques, conçues par des experts pour maîtriser la
            bureautique, le design graphique et les métiers du web à votre rythme.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <a
              href="#formations"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-md bg-light-primary text-light-on-primary font-body text-label-lg hover:opacity-90 active:scale-95 transition-transform duration-state-change ease-state-change whitespace-nowrap"
            >
              <span>Explorer les formations</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href="#pourquoi"
              className="inline-flex items-center justify-center px-gutter-lg py-3.5 rounded-md bg-light-surface-container text-light-on-surface border border-light-outline-variant font-body text-label-lg hover:bg-light-surface-container-low active:scale-95 transition-colors duration-state-change ease-state-change whitespace-nowrap"
            >
              Découvrir EdDigital
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-lg pt-gutter-md border-t border-light-outline-variant">
            <div className="flex items-center gap-gutter-xs">
              <BadgeCheck className="w-5 h-5 text-light-primary shrink-0" aria-hidden="true" />
              <span className="font-body text-label-lg text-light-on-surface-variant">
                Certificats reconnus
              </span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <Clock className="w-5 h-5 text-light-tertiary shrink-0" aria-hidden="true" />
              <span className="font-body text-label-lg text-light-on-surface-variant">
                Apprentissage flexible
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative rounded-xl overflow-hidden bg-light-surface-container border border-light-outline-variant shadow-sm p-gutter-sm">
            <SafeImage
              src={HERO_IMAGE_URL}
              alt="Étudiants noirs et métis utilisant des ordinateurs portables et tablettes numériques sur LearnHub"
              className="w-full aspect-[4/3] object-cover rounded-lg"
              fallbackType="hero"
              fallbackLabel="Apprentissage numérique EdDigital"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
