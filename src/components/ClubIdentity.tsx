import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

type TabKey = 'circolo' | 'holdem' | 'etichetta';

interface ClubPillar {
  key: TabKey;
  tabLabel: string;
  indexLabel: string;
  title: string;
  body: string;
  highlights: { label: string; value: string }[];
}

const PILLARS: ClubPillar[] = [
  {
    key: 'circolo',
    tabLabel: 'Il Circolo',
    indexLabel: '01. L’origine',
    title: 'Nato tra amici, cresciuto attorno al panno verde.',
    body: 'Il Tasso Poker Club nasce ad Azzano San Paolo dalla voglia di ritrovarsi dal vivo, lontano dal rumore e dalla fretta. Un punto di riferimento raccolto e curato per chi ama leggere l’avversario negli occhi e condividere una serata autentica.',
    highlights: [
      { label: 'Territorio', value: 'Azzano San Paolo (BG)' },
      { label: 'Accesso', value: 'Riservato a soci e amici' },
      { label: 'Appuntamenti', value: 'Ogni lunedì e mercoledì' },
    ],
  },
  {
    key: 'holdem',
    tabLabel: "Texas Hold'em",
    indexLabel: '02. La disciplina',
    title: 'Pura strategia, pazienza e sangue freddo.',
    body: 'Dedichiamo le nostre serate esclusivamente al Texas Hold’em, la variante regina del poker sportivo. Strutture equilibrate, No Ante, carte di qualità e stack profondi per dare valore a ogni singola decisione.',
    highlights: [
      { label: 'Specialità', value: "No-Limit Texas Hold'em" },
      { label: 'Formula', value: 'Stack 35.000 · No Ante' },
      { label: 'Orario', value: 'Start 21:00 · Stop 02:30' },
    ],
  },
  {
    key: 'etichetta',
    tabLabel: 'Stile & Etichetta',
    indexLabel: '03. Il codice del tavolo',
    title: 'La classe si vede soprattutto quando si passa.',
    body: 'Al Tasso conta il rispetto prima ancora delle carte. Nessun eccesso, nessuna tensione fuori luogo: si gioca con serietà quando la mano è viva e si sorride insieme tra una distribuzione e l’altra.',
    highlights: [
      { label: 'Spirito', value: 'Fair play e correttezza' },
      { label: 'Ospitalità', value: 'Clima familiare ed elegante' },
      { label: 'Comunità', value: 'Gruppo selezionato su invito' },
    ],
  },
];

// Authentic club member cards replacing unrelated generated stock photography
const FEATURED_CARDS = [
  { src: '/assets/cards/card_07.jpg', alt: 'Carta socio Tasso Poker Club' },
  { src: '/assets/cards/card_14.jpg', alt: 'Carta socio Tasso Poker Club' },
  { src: '/assets/cards/card_28.jpg', alt: 'Carta socio Tasso Poker Club' },
];

export function ClubIdentity() {
  const [activeTab, setActiveTab] = useState<TabKey>('circolo');

  const current = PILLARS.find((p) => p.key === activeTab) ?? PILLARS[0];

  return (
    <section id="circolo" className="relative border-t border-[#D4AF76]/20 bg-[#071710] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Compact section header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-[#D4AF76] uppercase">
              Identità del club
            </p>
            <h2 className="text-balance mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4EFE6] sm:text-4xl">
              Piccolo per scelta, curato per passione.
            </h2>
          </div>

          {/* Interactive segmented filter tabs */}
          <div
            id="stile"
            role="tablist"
            aria-label="Pilastri del Tasso Poker Club"
            className="inline-flex w-full overflow-x-auto rounded-sm border border-[#D4AF76]/25 bg-[#05110B] p-1 md:w-auto"
          >
            {PILLARS.map((pillar) => {
              const isActive = pillar.key === activeTab;
              return (
                <button
                  key={pillar.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(pillar.key)}
                  className={`min-h-[40px] flex-1 rounded-sm px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76] md:flex-initial ${
                    isActive
                      ? 'bg-[#D4AF76] text-[#071710] font-semibold'
                      : 'text-[#B8C2BA] hover:text-[#F4EFE6]'
                  }`}
                >
                  {pillar.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 2-Column Editorial Split */}
        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Authentic Member Cards Fan Showcase */}
          <div className="lg:col-span-5">
            <div className="relative flex h-full min-h-[280px] flex-col items-center justify-center overflow-hidden rounded-sm border border-[#D4AF76]/20 bg-[radial-gradient(circle_at_50%_45%,rgba(23,66,46,0.45)_0%,#0C2318_100%)] p-6">
              <div className="relative flex items-center justify-center gap-2 sm:gap-3">
                {FEATURED_CARDS.map((card, i) => (
                  <div
                    key={card.src}
                    className={`w-24 overflow-hidden rounded-sm border border-[#D4AF76]/40 bg-[#071710] shadow-xl transition-transform duration-300 sm:w-28 ${
                      i === 0
                        ? '-rotate-6 translate-y-2'
                        : i === 1
                          ? 'z-10 scale-105 border-[#D4AF76]/80'
                          : 'rotate-6 translate-y-2'
                    }`}
                  >
                    <img
                      src={card.src}
                      alt={card.alt}
                      referrerPolicy="no-referrer"
                      className="aspect-[212/312] w-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <div className="mt-6 flex w-full items-center justify-between border-t border-white/10 pt-3 text-xs text-[#B8C2BA]">
                <span>Protagonisti del tavolo</span>
                <a
                  href="#carte"
                  className="font-medium text-[#D4AF76] transition-colors hover:text-[#E5C694]"
                >
                  Vedi tutte le 30 carte →
                </a>
              </div>
            </div>
          </div>

          {/* Right: Dynamic interactive content panel */}
          <div className="flex flex-col justify-between rounded-sm border border-[#D4AF76]/20 bg-[#0C2318] p-6 sm:p-8 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.key}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="font-mono text-xs text-[#D4AF76]">{current.indexLabel}</p>
                <h3 className="text-balance mt-3 font-display text-2xl font-semibold leading-snug text-[#F4EFE6] sm:text-3xl">
                  {current.title}
                </h3>
                <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#B8C2BA]">
                  {current.body}
                </p>

                <dl className="mt-8 grid gap-5 border-t border-white/10 pt-6 sm:grid-cols-3">
                  {current.highlights.map((item) => (
                    <div key={item.label}>
                      <dt className="text-xs text-[#B8C2BA]">{item.label}</dt>
                      <dd className="mt-1 text-sm font-medium text-[#F4EFE6]">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
