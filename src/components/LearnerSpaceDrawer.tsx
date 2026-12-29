import { Award, BookOpen, LogOut, X } from 'lucide-react';
import { Course, EnrollmentRecord, UserAccount } from '../types';

interface LearnerSpaceDrawerProps {
  isOpen: boolean;
  user: UserAccount | null;
  courses: Course[];
  enrollments: EnrollmentRecord[];
  onClose: () => void;
  onSelectCourse: (course: Course) => void;
  onOpenCatalog: () => void;
  onLogout: () => void;
}

export function LearnerSpaceDrawer({
  isOpen,
  user,
  courses,
  enrollments,
  onClose,
  onSelectCourse,
  onOpenCatalog,
  onLogout,
}: LearnerSpaceDrawerProps) {
  if (!isOpen || !user) return null;

  const enrolledItems = enrollments
    .map((record) => {
      const course = courses.find((c) => c.id === record.courseId);
      if (!course) return null;
      const pct =
        course.modules.length > 0
          ? Math.round((record.completedModuleIds.length / course.modules.length) * 100)
          : 0;
      return { record, course, pct };
    })
    .filter((item): item is { record: EnrollmentRecord; course: Course; pct: number } => Boolean(item));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="learner-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-light-secondary/50 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="bg-light-surface-container border-l border-light-outline-variant w-full max-w-md h-full flex flex-col shadow-xl">
        <div className="p-gutter-lg border-b border-light-outline-variant flex items-start justify-between gap-gutter-md">
          <div>
            <p className="font-body text-label-sm text-light-primary">Espace apprenant</p>
            <h3 id="learner-drawer-title" className="font-headline text-headline-md text-light-on-surface">
              {user.name}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">{user.email}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer mon espace"
            className="w-9 h-9 rounded-md border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h4 className="font-headline text-title-md text-light-on-surface">
              Mes formations ({enrolledItems.length})
            </h4>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenCatalog();
              }}
              className="font-body text-label-sm text-light-primary hover:underline cursor-pointer"
            >
              Explorer le catalogue
            </button>
          </div>

          {enrolledItems.length === 0 ? (
            <div className="border border-light-outline-variant rounded-lg p-gutter-lg bg-light-surface text-center flex flex-col items-center gap-gutter-sm">
              <BookOpen className="w-8 h-8 text-light-primary" aria-hidden="true" />
              <p className="font-headline text-title-md text-light-on-surface">
                Aucune formation inscrite
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Choisissez l&apos;un de nos 20 parcours pour commencer votre progression dès aujourd&apos;hui.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenCatalog();
                }}
                className="mt-2 px-gutter-md py-2.5 rounded-md bg-light-primary text-light-on-primary font-body text-label-lg cursor-pointer"
              >
                Parcourir les formations
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-gutter-md">
              {enrolledItems.map(({ course, record, pct }) => (
                <article
                  key={course.id}
                  className="border border-light-outline-variant rounded-lg p-gutter-md bg-light-surface flex flex-col gap-gutter-sm"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h5 className="font-headline text-title-md text-light-on-surface">
                        {course.title}
                      </h5>
                      <p className="font-body text-label-sm text-light-on-surface-variant">
                        {record.completedModuleIds.length} / {course.modules.length} modules terminés
                      </p>
                    </div>
                    <span className="font-mono text-label-sm text-light-primary tabular-nums">
                      {pct}%
                    </span>
                  </div>

                  <div className="w-full h-2 rounded-full bg-light-surface-container-low overflow-hidden">
                    <div
                      className="h-full bg-light-primary transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  {pct === 100 && (
                    <div className="flex items-center gap-2 text-light-on-tertiary-container bg-light-tertiary-container rounded-md px-3 py-1.5 font-body text-label-sm">
                      <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Certificat EdDigital débloqué</span>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectCourse(course);
                    }}
                    className="mt-1 w-full py-2 px-gutter-md rounded-md bg-light-surface-container border border-light-outline-variant text-light-on-surface font-body text-label-lg hover:bg-light-surface-container-low transition-colors cursor-pointer"
                  >
                    Ouvrir les modules
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>

        <div className="p-gutter-lg border-t border-light-outline-variant bg-light-surface-container">
          <button
            type="button"
            onClick={onLogout}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-gutter-md rounded-md border border-light-outline-variant text-light-on-surface font-body text-label-lg hover:bg-light-surface-container-low transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span>Se déconnecter</span>
          </button>
        </div>
      </aside>
    </div>
  );
}
