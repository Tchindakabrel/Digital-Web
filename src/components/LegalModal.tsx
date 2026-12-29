import { X } from 'lucide-react';

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export function LegalModal({ type, onClose }: LegalModalProps) {
  if (!type) return null;

  const isPrivacy = type === 'privacy';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-page-margin bg-light-secondary/60 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-light-surface-container border border-light-outline-variant rounded-xl max-w-lg w-full p-gutter-lg flex flex-col gap-gutter-md shadow-lg">
        <div className="flex items-start justify-between gap-gutter-md">
          <h3 id="legal-modal-title" className="font-headline text-headline-md text-light-on-surface">
            {isPrivacy ? 'Politique de confidentialité' : "Conditions d'utilisation"}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fenêtre"
            className="w-9 h-9 rounded-md border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant text-pretty">
          {isPrivacy ? (
            <>
              <p>
                EdDigital LearnHub respecte la confidentialité de vos informations personnelles. Les
                données saisies dans votre espace apprenant (nom, adresse e-mail et progression des
                modules) sont conservées localement dans votre navigateur.
              </p>
              <p>
                Aucune donnée n&apos;est vendue ou partagée avec des tiers publicitaires. Vous pouvez
                réinitialiser vos données à tout moment en vous déconnectant de votre espace.
              </p>
            </>
          ) : (
            <>
              <p>
                L&apos;accès aux parcours de formation EdDigital LearnHub est réservé à un usage
                personnel et pédagogique. Les contenus, exercices pratiques et supports de cours
                restent la propriété d&apos;EdDigital.
              </p>
              <p>
                Pour toute question relative aux inscriptions, tarifs en FCFA ou attestations de
                formation, contactez notre équipe à contact@eddigital-learnhub.com.
              </p>
            </>
          )}
        </div>

        <div className="flex justify-end pt-gutter-sm border-t border-light-outline-variant">
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-lg py-2.5 rounded-md bg-light-primary text-light-on-primary font-body text-label-lg hover:opacity-90 cursor-pointer"
          >
            Compris
          </button>
        </div>
      </div>
    </div>
  );
}
