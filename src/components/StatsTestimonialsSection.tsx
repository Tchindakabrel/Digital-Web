import { STATS, TESTIMONIALS } from '../data/courses';
import { SafeImage } from './SafeImage';

export function StatsTestimonialsSection() {
  return (
    <section id="statistiques" className="py-16 bg-light-secondary text-light-on-secondary">
      <div className="max-w-[1200px] mx-auto px-page-margin flex flex-col gap-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-lg pb-12 border-b border-white/15 reveal-on-scroll">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-gutter-xs">
              <span className="font-display text-display-lg-mobile md:text-display-lg text-orange-accent tabular-nums">
                {stat.value}
              </span>
              <span className="font-body text-title-md text-light-on-secondary">
                {stat.label}
              </span>
              <span className="font-body text-body-md text-white/75">
                {stat.description}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs reveal-on-scroll">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-secondary text-balance">
              Ce que disent nos apprenants
            </h2>
            <p className="font-body text-body-md text-white/80">
              Des parcours concrets qui ont accéléré leur insertion professionnelle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="reveal-on-scroll bg-light-surface-container text-light-on-surface rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-lg"
              >
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {item.quote}
                </p>
                <div className="flex items-center gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
                  <SafeImage
                    src={item.avatarUrl}
                    alt={item.avatarAlt}
                    className="w-11 h-11 rounded-full object-cover shrink-0"
                    fallbackType="avatar"
                    fallbackLabel={item.name}
                  />
                  <div className="flex flex-col">
                    <span className="font-headline text-title-md text-light-on-surface">
                      {item.name}
                    </span>
                    <span className="font-body text-label-sm text-light-on-surface-variant">
                      {item.roleLocation}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
