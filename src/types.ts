export type CourseCategory =
  | 'Essentiel'
  | 'Bureautique'
  | 'Design'
  | 'Développement'
  | 'Marketing'
  | 'Data';

export type CourseTagVariant = 'primary' | 'tertiary';

export interface CourseModule {
  id: string;
  title: string;
  duration: string;
}

export interface Course {
  id: string;
  title: string;
  shortTitle?: string;
  category: CourseCategory;
  badge: string;
  badgeVariant: CourseTagVariant;
  duration: string;
  priceFcfa: number;
  priceFormatted: string;
  level: 'Débutant' | 'Intermédiaire' | 'Avancé';
  summary: string;
  fullDescription: string;
  imageUrl?: string;
  imageAlt?: string;
  featured: boolean;
  instructor: string;
  instructorRole: string;
  modules: CourseModule[];
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  roleLocation: string;
  avatarUrl: string;
  avatarAlt: string;
}

export interface UserAccount {
  name: string;
  email: string;
  joinedAt: string;
}

export interface EnrollmentRecord {
  courseId: string;
  enrolledAt: string;
  completedModuleIds: string[];
}

export interface AppStorageState {
  user: UserAccount | null;
  enrollments: EnrollmentRecord[];
}
