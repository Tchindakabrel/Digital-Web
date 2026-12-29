import { Course } from '../types';
import { SafeImage } from './SafeImage';
import { ArrowRight } from 'lucide-react';

interface PopularCoursesSectionProps {
  courses: Course[];
  totalCoursesCount: number;
  enrolledCourseIds: string[];
  onSelectCourse: (course: Course) => void;
  onOpenCatalog: () => void;
}

export function PopularCoursesSection({
  courses,
  totalCoursesCount,
  enrolledCourseIds,
  onSelectCourse,
  onOpenCatalog,
}: PopularCoursesSectionProps) {
  return (
    <section id="formations" className="py-16 bg-light-surface-container-low border-y border-light-outline-variant">
      <div className="max-w-[1200px] mx-auto px-page-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-12 reveal-on-scroll">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Formations populaires
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Des programmes ciblés et opérationnels pour acquérir des compétences immédiatement
              applicables en entreprise.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenCatalog}
            className="inline-flex items-center gap-1.5 font-mono text-mono-md text-light-primary tabular-nums shrink-0 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm cursor-pointer"
          >
            <span>{totalCoursesCount} parcours disponibles</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {courses.map((course) => {
            const isEnrolled = enrolledCourseIds.includes(course.id);
            const badgeClass =
              course.badgeVariant === 'primary'
                ? 'bg-light-primary-container text-light-on-primary-container'
                : 'bg-light-tertiary-container text-light-on-tertiary-container';

            return (
              <article
                key={course.id}
                className="reveal-on-scroll bg-light-surface-container border border-light-outline-variant rounded-lg overflow-hidden flex flex-col h-full shadow-sm hover:-translate-y-1 transition-transform duration-state-change ease-state-change"
              >
                <div className="aspect-video bg-light-surface-container-low overflow-hidden">
                  <SafeImage
                    src={course.imageUrl}
                    alt={course.imageAlt || `Illustration de la formation ${course.title}`}
                    className="w-full h-full object-cover"
                    fallbackType="course"
                    fallbackLabel={course.shortTitle || course.title}
                  />
                </div>
                <div className="p-gutter-lg flex flex-col flex-1 gap-gutter-md">
                  <header className="flex flex-col gap-gutter-xs">
                    <div className="flex items-center justify-between gap-gutter-xs">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-body text-label-sm ${badgeClass}`}
                      >
                        {course.badge}
                      </span>
                      <span className="font-body text-label-sm text-light-on-surface-variant tabular-nums">
                        {course.duration}
                      </span>
                    </div>
                    <h3 className="font-headline text-title-lg text-light-on-surface pt-1">
                      {course.shortTitle || course.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {course.summary}
                    </p>
                  </header>

                  <div className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant mt-auto">
                    <span className="font-body text-label-sm text-light-on-surface-variant">
                      Tarif
                    </span>
                    <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                      {course.priceFormatted}
                    </span>
                  </div>

                  <footer>
                    <button
                      type="button"
                      onClick={() => onSelectCourse(course)}
                      className={`w-full inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-md font-body text-label-lg hover:opacity-90 active:scale-95 transition-transform duration-state-change ease-state-change cursor-pointer ${
                        isEnrolled
                          ? 'bg-light-secondary text-light-on-secondary'
                          : 'bg-light-primary text-light-on-primary'
                      }`}
                    >
                      <span>{isEnrolled ? 'Continuer le cours' : 'Voir la formation'}</span>
                    </button>
                  </footer>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
