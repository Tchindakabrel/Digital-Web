import { CheckCircle2, Circle, Clock, GraduationCap, User, X } from 'lucide-react';
import { Course, EnrollmentRecord } from '../types';
import { SafeImage } from './SafeImage';

interface CourseDetailModalProps {
  course: Course | null;
  enrollment: EnrollmentRecord | undefined;
  isSignedIn: boolean;
  onClose: () => void;
  onEnroll: (course: Course) => void;
  onToggleModule: (courseId: string, moduleId: string) => void;
}

export function CourseDetailModal({
  course,
  enrollment,
  isSignedIn,
  onClose,
  onEnroll,
  onToggleModule,
}: CourseDetailModalProps) {
  if (!course) return null;

  const isEnrolled = Boolean(enrollment);
  const completedIds = enrollment?.completedModuleIds ?? [];
  const progressPercent =
    course.modules.length > 0
      ? Math.round((completedIds.length / course.modules.length) * 100)
      : 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-page-margin bg-light-secondary/60 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-light-surface-container border border-light-outline-variant rounded-xl max-w-lg w-full max-h-[90vh] flex flex-col shadow-lg overflow-hidden">
        <div className="flex items-start justify-between gap-gutter-md p-gutter-lg border-b border-light-outline-variant">
          <div className="flex flex-col gap-1">
            <span className="font-body text-label-sm text-light-primary">
              {course.category} · {course.level}
            </span>
            <h3 id="course-modal-title" className="font-headline text-headline-md text-light-on-surface">
              {course.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fenêtre"
            className="w-9 h-9 rounded-md border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto p-gutter-lg flex flex-col gap-gutter-md">
          {course.imageUrl && (
            <div className="aspect-video rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
              <SafeImage
                src={course.imageUrl}
                alt={course.imageAlt || course.title}
                className="w-full h-full object-cover"
                fallbackType="course"
                fallbackLabel={course.title}
              />
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-gutter-sm bg-light-surface-container-low rounded-md p-gutter-md">
            <div className="flex items-center gap-2 font-body text-label-lg text-light-on-surface-variant">
              <Clock className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
              <span>Durée : {course.duration}</span>
            </div>
            <span className="font-mono text-mono-md text-light-primary tabular-nums">
              {course.priceFormatted}
            </span>
          </div>

          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            {course.fullDescription}
          </p>

          <div className="flex items-center gap-3 py-2 border-y border-light-outline-variant">
            <div className="w-9 h-9 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0">
              <User className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-label-lg text-light-on-surface">
                {course.instructor}
              </span>
              <span className="font-body text-label-sm text-light-on-surface-variant">
                {course.instructorRole}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h4 className="font-headline text-title-md text-light-on-surface">
                Programme ({course.modules.length} modules)
              </h4>
              {isEnrolled && (
                <span className="font-mono text-label-sm text-light-primary tabular-nums">
                  {progressPercent}% complété
                </span>
              )}
            </div>

            {isEnrolled && (
              <div className="w-full h-2 rounded-full bg-light-surface-container-low overflow-hidden">
                <div
                  className="h-full bg-light-primary transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            )}

            <ul className="flex flex-col gap-2 pt-1">
              {course.modules.map((mod) => {
                const done = completedIds.includes(mod.id);
                return (
                  <li key={mod.id}>
                    {isEnrolled ? (
                      <button
                        type="button"
                        onClick={() => onToggleModule(course.id, mod.id)}
                        className="w-full flex items-center justify-between gap-3 p-3 rounded-md border border-light-outline-variant hover:bg-light-surface-container-low text-left transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {done ? (
                            <CheckCircle2 className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
                          ) : (
                            <Circle className="w-4 h-4 text-light-outline shrink-0" aria-hidden="true" />
                          )}
                          <span
                            className={`font-body text-body-md truncate ${
                              done ? 'text-light-on-surface-variant line-through' : 'text-light-on-surface'
                            }`}
                          >
                            {mod.title}
                          </span>
                        </div>
                        <span className="font-mono text-label-sm text-light-on-surface-variant shrink-0 tabular-nums">
                          {mod.duration}
                        </span>
                      </button>
                    ) : (
                      <div className="flex items-center justify-between gap-3 p-3 rounded-md bg-light-surface border border-light-outline-variant">
                        <span className="font-body text-body-md text-light-on-surface">
                          {mod.title}
                        </span>
                        <span className="font-mono text-label-sm text-light-on-surface-variant shrink-0 tabular-nums">
                          {mod.duration}
                        </span>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="p-gutter-lg border-t border-light-outline-variant bg-light-surface-container">
          {isEnrolled ? (
            <div className="flex items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-2 text-light-primary font-body text-label-lg">
                <GraduationCap className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>
                  {progressPercent === 100
                    ? 'Formation terminée — Certificat prêt'
                    : 'Inscrit à cette formation'}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="px-gutter-md py-2.5 rounded-md bg-light-secondary text-light-on-secondary font-body text-label-lg hover:opacity-90 cursor-pointer"
              >
                Fermer
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onEnroll(course)}
              className="w-full py-3 px-gutter-md rounded-md bg-light-primary text-light-on-primary font-body text-label-lg hover:opacity-90 active:scale-[0.99] transition-all cursor-pointer"
            >
              {isSignedIn ? 'Confirmer mon inscription' : "S'inscrire à cette formation"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
