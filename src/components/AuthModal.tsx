import { FormEvent, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { Course } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  mode: 'connexion' | 'inscription';
  preselectedCourse: Course | null;
  onClose: () => void;
  onOpenSpace: () => void;
  onSwitchMode: (mode: 'connexion' | 'inscription') => void;
  onSubmitAuth: (payload: { name: string; email: string; mode: 'connexion' | 'inscription' }) => void;
}

export function AuthModal({
  isOpen,
  mode,
  preselectedCourse,
  onClose,
  onOpenSpace,
  onSwitchMode,
  onSubmitAuth,
}: AuthModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const isSignup = mode === 'inscription';

  const handleClose = () => {
    setError('');
    setSubmitted(false);
    setPassword('');
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedName = name.trim();

    if (isSignup && trimmedName.length < 2) {
      setError('Veuillez saisir votre nom complet.');
      return;
    }
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setError('Veuillez saisir une adresse e-mail valide.');
      return;
    }
    if (password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères.');
      return;
    }

    setError('');
    const fallbackName = trimmedEmail.split('@')[0].replace(/[._-]/g, ' ');
    const displayName =
      isSignup
        ? trimmedName
        : fallbackName.charAt(0).toUpperCase() + fallbackName.slice(1);

    onSubmitAuth({
      name: displayName,
      email: trimmedEmail,
      mode,
    });
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-page-margin bg-light-secondary/60 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="bg-light-surface-container border border-light-outline-variant rounded-xl max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md shadow-lg">
        <div className="flex items-start justify-between gap-gutter-md">
          <h3 id="auth-modal-title" className="font-headline text-headline-md text-light-on-surface">
            {isSignup ? 'Créer un compte LearnHub' : 'Connexion à LearnHub'}
          </h3>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Fermer la fenêtre"
            className="w-9 h-9 rounded-md border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="flex flex-col items-center text-center gap-gutter-sm py-gutter-md">
            <CheckCircle2 className="w-12 h-12 text-light-primary" aria-hidden="true" />
            <p className="font-headline text-title-lg text-light-on-surface">
              {isSignup ? 'Bienvenue sur EdDigital LearnHub !' : 'Connexion réussie !'}
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {preselectedCourse
                ? `Vous êtes maintenant inscrit à ${preselectedCourse.title}.`
                : "Votre espace d'apprentissage est prêt."}
            </p>
            <button
              type="button"
              onClick={() => {
                handleClose();
                onOpenSpace();
              }}
              className="mt-2 px-gutter-lg py-2.5 rounded-md bg-light-primary text-light-on-primary font-body text-label-lg hover:opacity-90 cursor-pointer"
            >
              Accéder à mon espace
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
            {preselectedCourse && (
              <p className="font-body text-label-lg text-light-primary bg-light-primary-container/60 rounded-md px-3 py-2">
                Formation sélectionnée : {preselectedCourse.title} ({preselectedCourse.priceFormatted})
              </p>
            )}

            {isSignup && (
              <div className="flex flex-col gap-1">
                <label htmlFor="auth-name" className="font-body text-label-lg text-light-on-surface">
                  Nom complet
                </label>
                <input
                  id="auth-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex. Aminata Diallo"
                  className="px-3 py-2.5 rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary"
                />
              </div>
            )}

            <div className="flex flex-col gap-1">
              <label htmlFor="auth-email" className="font-body text-label-lg text-light-on-surface">
                Adresse e-mail
              </label>
              <input
                id="auth-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nom@exemple.com"
                className="px-3 py-2.5 rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="auth-pass" className="font-body text-label-lg text-light-on-surface">
                Mot de passe
              </label>
              <input
                id="auth-pass"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="px-3 py-2.5 rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary"
              />
            </div>

            {error && (
              <p role="alert" className="font-body text-label-sm text-light-error">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 px-gutter-md rounded-md bg-light-primary text-light-on-primary font-body text-label-lg hover:opacity-90 active:scale-[0.99] transition-all cursor-pointer"
            >
              {isSignup ? 'Finaliser mon inscription' : 'Se connecter'}
            </button>

            <div className="text-center pt-1">
              <button
                type="button"
                onClick={() => {
                  setError('');
                  onSwitchMode(isSignup ? 'connexion' : 'inscription');
                }}
                className="font-body text-label-lg text-light-on-surface-variant hover:text-light-primary cursor-pointer"
              >
                {isSignup
                  ? 'Déjà un compte ? Se connecter'
                  : "Pas encore de compte ? S'inscrire"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
