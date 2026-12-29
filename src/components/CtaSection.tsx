import { ArrowRight } from 'lucide-react';

interface CtaSectionProps {
  onJoinClick: () => void;
}

export function CtaSection({ onJoinClick }: CtaSectionProps) {
  return (
    <section id="cta" className="py-16 md:py-20">
      <div className="max-w-[1200px] mx-auto px-page-margin">
        <div className="reveal-on-scroll bg-light-surface-container border border-light-outline-variant rounded-xl p-8 md:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-xl shadow-sm">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Prêt à passer au niveau supérieur avec EdDigital ?
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Rejoignez LearnHub dès aujourd&apos;hui et accédez à nos 20 formations pratiques pour
              transformer vos ambitions numériques en résultats concrets.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
            <button
              type="button"
              onClick={onJoinClick}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-md bg-light-tertiary text-light-on-tertiary font-body text-label-lg hover:opacity-90 active:scale-95 transition-transform duration-state-change ease-state-change whitespace-nowrap cursor-pointer"
            >
              <span>Rejoindre EdDigital</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
