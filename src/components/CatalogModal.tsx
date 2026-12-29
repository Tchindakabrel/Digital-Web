import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { Course, CourseCategory } from '../types';

interface CatalogModalProps {
  isOpen: boolean;
  courses: Course[];
  enrolledCourseIds: string[];
  onClose: () => void;
  onSelectCourse: (course: Course) => void;
}

const CATEGORIES: Array<'Toutes' | CourseCategory> = [
  'Toutes',
  'Essentiel',
  'Bureautique',
  'Design',
  'Développement',
  'Marketing',
  'Data',
];

export function CatalogModal({
  isOpen,
  courses,
  enrolledCourseIds,
  onClose,
  onSelectCourse,
}: CatalogModalProps) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'Toutes' | CourseCategory>('Toutes');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesCategory =
        activeCategory === 'Toutes' || course.category === activeCategory;
      const matchesQuery =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.summary.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [courses, query, activeCategory]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="catalog-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-page-margin bg-light-secondary/60 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-light-surface-container border border-light-outline-variant rounded-xl max-w-5xl w-full max-h-[88vh] flex flex-col shadow-lg overflow-hidden">
        <div className="flex items-start justify-between gap-gutter-md p-gutter-lg border-b border-light-outline-variant">
          <div>
            <h3 id="catalog-modal-title" className="font-headline text-headline-md text-light-on-surface">
              Catalogue complet EdDigital LearnHub
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Explorez nos {courses.length} parcours pratiques et filtrez par domaine de compétence.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le catalogue"
            className="w-9 h-9 rounded-md border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-gutter-lg border-b border-light-outline-variant bg-light-surface flex flex-col gap-gutter-md">
          <div className="relative">
            <Search
              className="w-4 h-4 text-light-outline absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher une formation (Excel, Figma, Web, SQL...)"
              className="w-full pl-10 pr-4 py-2.5 rounded-md border border-light-outline-variant bg-light-surface-container text-light-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-3 py-1.5 rounded-md font-body text-label-sm transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container border border-light-outline-variant text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="overflow-y-auto p-gutter-lg flex-1 bg-light-surface-container-low">
          {filtered.length === 0 ? (
            <div className="text-center py-12 flex flex-col items-center gap-2">
              <p className="font-headline text-title-md text-light-on-surface">
                Aucune formation ne correspond à votre recherche.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveCategory('Toutes');
                }}
                className="font-body text-label-lg text-light-primary hover:underline cursor-pointer"
              >
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
              {filtered.map((course) => {
                const isEnrolled = enrolledCourseIds.includes(course.id);
                return (
                  <article
                    key={course.id}
                    className="bg-light-surface-container border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm"
                  >
                    <div className="flex items-center justify-between gap-2 text-label-sm font-body text-light-on-surface-variant">
                      <span className="text-light-primary font-semibold">{course.category}</span>
                      <span className="tabular-nums">{course.duration}</span>
                    </div>
                    <h4 className="font-headline text-title-md text-light-on-surface">
                      {course.title}
                    </h4>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty flex-1">
                      {course.summary}
                    </p>
                    <div className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant">
                      <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                        {course.priceFormatted}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectCourse(course)}
                        className={`px-3 py-1.5 rounded-md font-body text-label-sm cursor-pointer ${
                          isEnrolled
                            ? 'bg-light-secondary text-light-on-secondary'
                            : 'bg-light-primary text-light-on-primary hover:opacity-90'
                        }`}
                      >
                        {isEnrolled ? 'Continuer' : 'Détails'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
