import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { COURSES, FEATURED_COURSES } from './data/courses';
import { AppStorageState, Course } from './types';
import { loadAppState, saveAppState } from './utils/storage';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PopularCoursesSection } from './components/PopularCoursesSection';
import { WhySection } from './components/WhySection';
import { StatsTestimonialsSection } from './components/StatsTestimonialsSection';
import { CtaSection } from './components/CtaSection';
import { Footer } from './components/Footer';
import { CourseDetailModal } from './components/CourseDetailModal';
import { AuthModal } from './components/AuthModal';
import { CatalogModal } from './components/CatalogModal';
import { LearnerSpaceDrawer } from './components/LearnerSpaceDrawer';
import { LegalModal } from './components/LegalModal';

export default function App() {
  const [appState, setAppState] = useState<AppStorageState>(() => loadAppState());
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'connexion' | 'inscription'>('inscription');
  const [preselectedCourse, setPreselectedCourse] = useState<Course | null>(null);
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [spaceOpen, setSpaceOpen] = useState(false);
  const [legalType, setLegalType] = useState<'privacy' | 'terms' | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    saveAppState(appState);
  }, [appState]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    const revealItems = document.querySelectorAll('.reveal-on-scroll');
    if (!('IntersectionObserver' in window) || revealItems.length === 0) return;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('is-entering');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    revealItems.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight) {
        el.classList.add('is-entering');
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (authModalOpen) {
        setAuthModalOpen(false);
      } else if (selectedCourse) {
        setSelectedCourse(null);
      } else if (spaceOpen) {
        setSpaceOpen(false);
      } else if (catalogOpen) {
        setCatalogOpen(false);
      } else if (legalType) {
        setLegalType(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [authModalOpen, selectedCourse, spaceOpen, catalogOpen, legalType]);

  const enrolledCourseIds = appState.enrollments.map((item) => item.courseId);

  const openAuthModal = (mode: 'connexion' | 'inscription', course: Course | null = null) => {
    setAuthMode(mode);
    setPreselectedCourse(course);
    setAuthModalOpen(true);
  };

  const enrollInCourse = (course: Course) => {
    if (!appState.user) {
      setSelectedCourse(null);
      openAuthModal('inscription', course);
      return;
    }

    setAppState((prev) => {
      const exists = prev.enrollments.some((item) => item.courseId === course.id);
      if (exists) return prev;
      return {
        ...prev,
        enrollments: [
          ...prev.enrollments,
          {
            courseId: course.id,
            enrolledAt: new Date().toISOString(),
            completedModuleIds: [],
          },
        ],
      };
    });
    setToastMessage(`Inscription confirmée : ${course.title}`);
  };

  const handleSubmitAuth = ({ name, email }: { name: string; email: string }) => {
    setAppState((prev) => {
      const nextEnrollments = [...prev.enrollments];
      if (
        preselectedCourse &&
        !nextEnrollments.some((item) => item.courseId === preselectedCourse.id)
      ) {
        nextEnrollments.push({
          courseId: preselectedCourse.id,
          enrolledAt: new Date().toISOString(),
          completedModuleIds: [],
        });
      }
      return {
        user: {
          name,
          email,
          joinedAt: prev.user?.joinedAt ?? new Date().toISOString(),
        },
        enrollments: nextEnrollments,
      };
    });
  };

  const handleToggleModule = (courseId: string, moduleId: string) => {
    setAppState((prev) => ({
      ...prev,
      enrollments: prev.enrollments.map((item) => {
        if (item.courseId !== courseId) return item;
        const alreadyDone = item.completedModuleIds.includes(moduleId);
        return {
          ...item,
          completedModuleIds: alreadyDone
            ? item.completedModuleIds.filter((id) => id !== moduleId)
            : [...item.completedModuleIds, moduleId],
        };
      }),
    }));
  };

  const handleLogout = () => {
    setSpaceOpen(false);
    setAppState({ user: null, enrollments: [] });
    setToastMessage('Vous êtes déconnecté de votre espace.');
  };

  const handleSocialClick = (network: string) => {
    setToastMessage(`Rejoignez bientôt la communauté EdDigital sur ${network}.`);
  };

  const selectedEnrollment = selectedCourse
    ? appState.enrollments.find((item) => item.courseId === selectedCourse.id)
    : undefined;

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface font-body antialiased flex flex-col">
      <Navbar
        user={appState.user}
        enrollmentCount={appState.enrollments.length}
        onOpenAuth={(mode) => openAuthModal(mode, null)}
        onOpenSpace={() => setSpaceOpen(true)}
      />

      <main className="flex-1">
        <HeroSection />
        <PopularCoursesSection
          courses={FEATURED_COURSES}
          totalCoursesCount={COURSES.length}
          enrolledCourseIds={enrolledCourseIds}
          onSelectCourse={(course) => setSelectedCourse(course)}
          onOpenCatalog={() => setCatalogOpen(true)}
        />
        <WhySection />
        <StatsTestimonialsSection />
        <CtaSection
          onJoinClick={() =>
            appState.user ? setSpaceOpen(true) : openAuthModal('inscription', null)
          }
        />
      </main>

      <Footer
        featuredCourses={FEATURED_COURSES}
        onSelectCourse={(course) => setSelectedCourse(course)}
        onOpenLegal={(type) => setLegalType(type)}
        onSocialClick={handleSocialClick}
      />

      <CourseDetailModal
        course={selectedCourse}
        enrollment={selectedEnrollment}
        isSignedIn={Boolean(appState.user)}
        onClose={() => setSelectedCourse(null)}
        onEnroll={enrollInCourse}
        onToggleModule={handleToggleModule}
      />

      <AuthModal
        isOpen={authModalOpen}
        mode={authMode}
        preselectedCourse={preselectedCourse}
        onClose={() => {
          setAuthModalOpen(false);
          setPreselectedCourse(null);
        }}
        onOpenSpace={() => setSpaceOpen(true)}
        onSwitchMode={(mode) => setAuthMode(mode)}
        onSubmitAuth={handleSubmitAuth}
      />

      <CatalogModal
        isOpen={catalogOpen}
        courses={COURSES}
        enrolledCourseIds={enrolledCourseIds}
        onClose={() => setCatalogOpen(false)}
        onSelectCourse={(course) => {
          setCatalogOpen(false);
          setSelectedCourse(course);
        }}
      />

      <LearnerSpaceDrawer
        isOpen={spaceOpen}
        user={appState.user}
        courses={COURSES}
        enrollments={appState.enrollments}
        onClose={() => setSpaceOpen(false)}
        onSelectCourse={(course) => setSelectedCourse(course)}
        onOpenCatalog={() => setCatalogOpen(true)}
        onLogout={handleLogout}
      />

      <LegalModal type={legalType} onClose={() => setLegalType(null)} />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-[60] flex items-center gap-2.5 bg-light-secondary text-light-on-secondary px-4 py-3 rounded-lg shadow-lg border border-white/10 font-body text-label-lg"
        >
          <CheckCircle2 className="w-4 h-4 text-orange-accent shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
