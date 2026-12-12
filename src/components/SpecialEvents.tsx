import { useState } from 'react';
import { CalendarDays, Maximize2, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

const EAGLE_LOGO = '/assets/tasso-eagle-logo.png';
const CLUB_PHONE_E164 = '393355288778';

interface SpecialEventItem {
  id: string;
  dateLabel: string;
  occasion: string;
  title: string;
  subtitle: string;
  description: string;
  formatNotes: string[];
  posterImg: string;
}

const SPECIAL_EVENTS: SpecialEventItem[] = [
  {
    id: 'epifania',
    dateLabel: '06 Gennaio 2027',
    occasion: 'Epifania',
    title: 'Main Event',
    subtitle: 'Torneo di Apertura Stagione',
    description:
      "L'evento inaugurale del nuovo anno al Tasso Poker Club. Una serata con struttura profonda e atmosfera da grande appuntamento per aprire la stagione 2027 nel modo più prestigioso.",
    formatNotes: [
      'Disciplina: Texas Hold’em Main Event',
      'Sede: Azzano San Paolo · Tasso Poker Club',
      'Posti riservati a soci e invitati',
    ],
    posterImg: '/src/assets/images/evento_epifania_main_event_1796994691010.jpg',
  },
  {
    id: 'pasquetta',
    dateLabel: '29 Marzo 2027',
    occasion: 'Speciale Pasquetta',
    title: 'Super Tecnico · Omaha',
    subtitle: 'La sfida a 4 carte per veri strateghi',
    description:
      'Un appuntamento dedicato al poker più tecnico e analitico: si gioca a Omaha, con quattro carte coperte, dinamiche profonde e decisioni al millimetro pensate per chi ama la pura strategia.',
    formatNotes: [
      'Disciplina: Torneo Super Tecnico Omaha (4 carte)',
      'Livello: Tecnico e strategico',
      'Sede: Azzano San Paolo · Tasso Poker Club',
    ],
    posterImg: '/src/assets/images/evento_omaha_super_tecnico_1796994695772.jpg',
  },
  {
    id: 'natale',
    dateLabel: '18 Dicembre 2027',
    occasion: 'Speciale Natale',
    title: 'Torneo di Natale',
    subtitle: 'Gran Galà di Fine Stagione',
    description:
      'La serata natalizia più attesa del circolo: poker, brindisi e spirito di gruppo per chiudere insieme un anno intero di sfide attorno al panno verde.',
    formatNotes: [
      'Disciplina: Torneo Speciale di Natale',
      'Clima: Serata festiva tra amici e soci',
      'Sede: Azzano San Paolo · Tasso Poker Club',
    ],
    posterImg: '/src/assets/images/evento_torneo_natale_1796994694811.jpg',
  },
];

export function SpecialEvents() {
  const [selectedEvent, setSelectedEvent] = useState<SpecialEventItem | null>(null);

  return (
    <>
      <section
        id="eventi-speciali"
        className="border-t border-[#D4AF76]/20 bg-[#071710] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-[#D4AF76] uppercase">
                Appuntamenti Fuori Campionato · 2027
              </p>
              <h2 className="text-balance mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4EFE6] sm:text-4xl">
                I 3 Grandi Eventi Speciali.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#B8C2BA]">
              Tre date uniche fuori dalle tappe settimanali: tocca una locandina per leggere tutti i dettagli della serata.
            </p>
          </div>

          {/* 3 Editorial Locandine */}
          <div className="mt-10 grid gap-6 md:grid-cols-3 lg:gap-8">
            {SPECIAL_EVENTS.map((ev) => (
              <article
                key={ev.id}
                className="group relative flex flex-col overflow-hidden rounded-sm border border-[#D4AF76]/30 bg-[#05110B] shadow-[0_22px_50px_-15px_rgba(0,0,0,0.8)] transition-transform duration-200 hover:-translate-y-1 hover:border-[#D4AF76]/75"
              >
                {/* Locandina Poster Frame (3:4) */}
                <button
                  type="button"
                  onClick={() => setSelectedEvent(ev)}
                  aria-label={`Apri locandina ${ev.title} del ${ev.dateLabel}`}
                  className="relative aspect-[3/4] w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76]"
                >
                  <img
                    src={ev.posterImg}
                    alt={`Locandina ${ev.title} - ${ev.dateLabel}`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />

                  {/* Measured contrast scrim for crisp typography */}
                  <div className="absolute inset-0 bg-gradient-to-b from-[#040F0A]/85 via-[#040F0A]/20 to-[#040F0A]/95" />

                  {/* Top Lockup inside Locandina: Official Eagle + Date */}
                  <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5">
                    <div className="flex items-center gap-2">
                      <img
                        src={EAGLE_LOGO}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                        className="h-10 w-10 object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
                      />
                      <span className="text-[11px] font-semibold tracking-[0.14em] text-[#D4AF76] uppercase">
                        Tasso Poker
                      </span>
                    </div>
                    <span className="font-mono text-[11px] font-medium tabular-nums text-[#F4EFE6]/90">
                      {ev.dateLabel}
                    </span>
                  </div>

                  {/* Bottom Typography inside Locandina */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="text-xs font-medium tracking-[0.16em] text-[#D4AF76] uppercase">
                      {ev.occasion}
                    </p>
                    <h3 className="text-balance mt-1.5 font-display text-3xl font-semibold leading-none text-[#F4EFE6]">
                      {ev.title}
                    </h3>
                    <p className="mt-2 text-xs font-medium text-[#B8C2BA]">{ev.subtitle}</p>

                    <div className="mt-4 flex items-center justify-between border-t border-[#D4AF76]/25 pt-3 text-xs">
                      <span className="text-[#F4EFE6]/90">Azzano San Paolo</span>
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#D4AF76]">
                        <span>Dettagli</span>
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Locandina Detail Lightbox Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setSelectedEvent(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Locandina ${selectedEvent.title}`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-sm border border-[#D4AF76]/40 bg-[#081A12] shadow-2xl md:grid-cols-12"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                aria-label="Chiudi locandina"
                className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 bg-[#071710]/90 text-[#F4EFE6] transition-colors hover:border-[#D4AF76] hover:text-[#D4AF76]"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Left: Poster Preview */}
              <div className="relative aspect-[3/4] md:col-span-5 md:aspect-auto">
                <img
                  src={selectedEvent.posterImg}
                  alt={selectedEvent.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081A12]/80 via-transparent to-transparent" />
              </div>

              {/* Right: Full Event Explanation */}
              <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
                <div>
                  <div className="flex items-center gap-2.5 text-xs font-medium text-[#D4AF76]">
                    <CalendarDays className="h-4 w-4" aria-hidden="true" />
                    <span className="font-mono tabular-nums uppercase">
                      {selectedEvent.dateLabel} · {selectedEvent.occasion}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-3xl font-semibold text-[#F4EFE6] sm:text-4xl">
                    {selectedEvent.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#D4AF76]">
                    {selectedEvent.subtitle}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#B8C2BA]">
                    {selectedEvent.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-xs text-[#F4EFE6]">
                    {selectedEvent.formatNotes.map((note) => (
                      <li key={note} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-xs bg-[#D4AF76]" aria-hidden="true" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={`https://wa.me/${CLUB_PHONE_E164}?text=${encodeURIComponent(
                      `Ciao, vorrei informazioni per l'evento speciale "${selectedEvent.title}" del ${selectedEvent.dateLabel}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-sm bg-[#D4AF76] px-5 py-2.5 text-xs font-semibold text-[#071710] whitespace-nowrap transition-colors hover:bg-[#E5C694]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Info su WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedEvent(null)}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#D4AF76]/30 px-4 py-2.5 text-xs font-medium text-[#F4EFE6] transition-colors hover:border-[#D4AF76]"
                  >
                    Chiudi
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
