import { ArrowRight, GraduationCap, Headphones, Laptop, MonitorSmartphone } from 'lucide-react';
import { PILLARS } from '../data/courses';

function PillarIcon({ iconName }: { iconName: 'school' | 'laptop' | 'devices' | 'support' }) {
  switch (iconName) {
    case 'school':
      return <GraduationCap className="w-5 h-5" aria-hidden="true" />;
    case 'laptop':
      return <Laptop className="w-5 h-5" aria-hidden="true" />;
    case 'devices':
      return <MonitorSmartphone className="w-5 h-5" aria-hidden="true" />;
    case 'support':
      return <Headphones className="w-5 h-5" aria-hidden="true" />;
  }
}

export function WhySection() {
  return (
    <section id="pourquoi" className="py-16 md:py-20">
      <div className="max-w-[1200px] mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-5 flex flex-col gap-gutter-md reveal-on-scroll">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Pourquoi choisir EdDigital ?
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Nous combinons exigence pédagogique, projets réels et suivi humain pour transformer
            chaque heure d&apos;apprentissage en compétence durable.
          </p>
          <div className="pt-gutter-sm">
            <a
              href="#cta"
              className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-light-primary hover:underline"
            >
              <span>Commencer votre parcours</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
          {PILLARS.map((pillar) => {
            const iconBoxClass =
              pillar.variant === 'primary'
                ? 'bg-light-primary-container text-light-on-primary-container'
                : 'bg-light-tertiary-container text-light-on-tertiary-container';

            return (
              <article
                key={pillar.id}
                className="reveal-on-scroll bg-light-surface-container border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md shadow-sm"
              >
                <div className={`w-11 h-11 rounded-md flex items-center justify-center ${iconBoxClass}`}>
                  <PillarIcon iconName={pillar.iconName} />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    {pillar.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {pillar.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
