import { useCallback, useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Maximize2,
  X,
  ZoomIn,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

const CALENDAR_POSTER_URL = '/assets/aistudio/Tasso_Poker_Club_b273274e.png';
const EAGLE_LOGO = '/assets/tasso-eagle-logo.png';

const CARD_FILES = Array.from({ length: 30 }, (_, i) => {
  const num = String(i + 1).padStart(2, '0');
  return {
    id: i + 1,
    src: `/assets/cards/card_${num}.jpg`,
    label: `Carta Socio #${num}`,
  };
});

// Special 2027 dates & Cup Final Table from the official PDF
const SPECIAL_DATES_2027: Record<string, string> = {
  '2027-01-06': 'Main Event · Epifania',
  '2027-03-29': 'Super Tecnico · Omaha (Pasquetta)',
  '2027-04-15': 'Tavolo Finale 1ª Edizione',
  '2027-12-18': 'Torneo di Natale',
};

// Check if a date in 2027 falls within one of the 3 Championship Editions on Monday (1) or Wednesday (3)
function isCupSessionDay(year: number, monthIdx: number, day: number): boolean {
  const d = new Date(year, monthIdx, day);
  const dow = d.getDay(); // 1 = Mon, 3 = Wed
  if (dow !== 1 && dow !== 3) return false;

  const t = d.getTime();
  const ed1Start = new Date(2027, 0, 11).getTime();
  const ed1End = new Date(2027, 3, 14).getTime();
  const ed2Start = new Date(2027, 3, 19).getTime();
  const ed2End = new Date(2027, 6, 19).getTime();
  const ed3Start = new Date(2027, 8, 1).getTime();
  const ed3End = new Date(2027, 11, 15).getTime();

  return (
    (t >= ed1Start && t <= ed1End) ||
    (t >= ed2Start && t <= ed2End) ||
    (t >= ed3Start && t <= ed3End)
  );
}

interface MonthInfo {
  index: number;
  name: string;
  accentHex: string;
  weeks: { weekNum: number; days: (number | null)[] }[];
}

const MONTHS_2027: MonthInfo[] = (() => {
  const names = [
    'Gennaio',
    'Febbraio',
    'Marzo',
    'Aprile',
    'Maggio',
    'Giugno',
    'Luglio',
    'Agosto',
    'Settembre',
    'Ottobre',
    'Novembre',
    'Dicembre',
  ];
  const accents = [
    '#2C6EB5',
    '#5285A6',
    '#4A8B4F',
    '#85A83F',
    '#D4C138',
    '#D49B38',
    '#C76A32',
    '#B83A3A',
    '#C45271',
    '#914694',
    '#6B548C',
    '#2E4F8E',
  ];

  const getIsoWeek = (date: Date) => {
    const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const dayNum = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    return Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  };

  return names.map((name, monthIdx) => {
    const firstDay = new Date(2027, monthIdx, 1);
    const daysInMonth = new Date(2027, monthIdx + 1, 0).getDate();
    const startOffset = (firstDay.getDay() + 6) % 7;

    const cells: (number | null)[] = [];
    for (let i = 0; i < startOffset; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);
    while (cells.length % 7 !== 0) cells.push(null);

    const weeks: { weekNum: number; days: (number | null)[] }[] = [];
    for (let i = 0; i < cells.length; i += 7) {
      const slice = cells.slice(i, i + 7);
      const firstRealDay = slice.find((d) => d !== null) ?? 1;
      const weekNum = getIsoWeek(new Date(2027, monthIdx, firstRealDay));
      weeks.push({ weekNum, days: slice });
    }

    return {
      index: monthIdx,
      name,
      accentHex: accents[monthIdx],
      weeks,
    };
  });
})();

type CalendarViewMode = 'interattivo' | 'manifesto';

export function CalendarAndGallery() {
  const [calendarMode, setCalendarMode] = useState<CalendarViewMode>('interattivo');
  const [selectedMonth, setSelectedMonth] = useState<number>(0);
  const [showAllCards, setShowAllCards] = useState<boolean>(false);
  const [lightboxCardIdx, setLightboxCardIdx] = useState<number | null>(null);
  const [posterLightboxOpen, setPosterLightboxOpen] = useState<boolean>(false);

  const visibleCards = showAllCards ? CARD_FILES : CARD_FILES.slice(0, 10);
  const currentMonth = MONTHS_2027[selectedMonth];

  const closeAllModals = useCallback(() => {
    setLightboxCardIdx(null);
    setPosterLightboxOpen(false);
  }, []);

  const prevCard = useCallback(() => {
    setLightboxCardIdx((idx) =>
      idx === null ? null : (idx - 1 + CARD_FILES.length) % CARD_FILES.length
    );
  }, []);

  const nextCard = useCallback(() => {
    setLightboxCardIdx((idx) => (idx === null ? null : (idx + 1) % CARD_FILES.length));
  }, []);

  useEffect(() => {
    if (lightboxCardIdx === null && !posterLightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAllModals();
      if (lightboxCardIdx !== null) {
        if (e.key === 'ArrowLeft') prevCard();
        if (e.key === 'ArrowRight') nextCard();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxCardIdx, posterLightboxOpen, closeAllModals, prevCard, nextCard]);

  // Special events inside the currently viewed month
  const monthSpecials = Object.entries(SPECIAL_DATES_2027).filter(([iso]) => {
    const m = Number(iso.split('-')[1]) - 1;
    return m === selectedMonth;
  });

  return (
    <>
      {/* SECTION 1: CALENDARIO UFFICIALE 2027 */}
      <section
        id="calendario"
        className="border-t border-[#D4AF76]/20 bg-[#081A12] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-[#D4AF76] uppercase">
                Stagione 2027
              </p>
              <h2 className="text-balance mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4EFE6] sm:text-4xl">
                Calendario Ufficiale Tasso Poker Club.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Modalità visualizzazione calendario"
              className="inline-flex w-full rounded-sm border border-[#D4AF76]/25 bg-[#05110B] p-1 md:w-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={calendarMode === 'interattivo'}
                onClick={() => setCalendarMode('interattivo')}
                className={`min-h-[40px] flex-1 rounded-sm px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76] md:flex-initial ${
                  calendarMode === 'interattivo'
                    ? 'bg-[#D4AF76] text-[#071710] font-semibold'
                    : 'text-[#B8C2BA] hover:text-[#F4EFE6]'
                }`}
              >
                Vista Mensile
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={calendarMode === 'manifesto'}
                onClick={() => setCalendarMode('manifesto')}
                className={`min-h-[40px] flex-1 rounded-sm px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76] md:flex-initial ${
                  calendarMode === 'manifesto'
                    ? 'bg-[#D4AF76] text-[#071710] font-semibold'
                    : 'text-[#B8C2BA] hover:text-[#F4EFE6]'
                }`}
              >
                Manifesto Originale HD
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {calendarMode === 'interattivo' ? (
              <motion.div
                key="interattivo"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="mt-10 grid items-stretch gap-8 lg:grid-cols-12"
              >
                {/* Left: Clean Month Grid Picker + Active Month Table */}
                <div className="flex flex-col justify-between rounded-sm border border-[#D4AF76]/20 bg-[#0C2318] p-5 sm:p-7 lg:col-span-7">
                  <div>
                    <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4 md:grid-cols-6">
                      {MONTHS_2027.map((m) => {
                        const active = m.index === selectedMonth;
                        return (
                          <button
                            key={m.name}
                            type="button"
                            onClick={() => setSelectedMonth(m.index)}
                            className={`min-h-[38px] rounded-sm px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76] ${
                              active
                                ? 'bg-[#D4AF76] text-[#071710] font-semibold'
                                : 'border border-white/8 bg-[#071710]/70 text-[#B8C2BA] hover:border-[#D4AF76]/45 hover:text-[#F4EFE6]'
                            }`}
                          >
                            {m.name.slice(0, 3)}
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-7 flex items-center justify-between border-b border-white/10 pb-4">
                      <div className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="h-3 w-3 rounded-xs"
                          style={{ backgroundColor: currentMonth.accentHex }}
                        />
                        <h3 className="font-display text-2xl font-semibold text-[#F4EFE6] sm:text-3xl">
                          {currentMonth.name}{' '}
                          <span className="font-mono text-lg font-normal text-[#D4AF76] tabular-nums">
                            2027
                          </span>
                        </h3>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedMonth((m) => (m - 1 + 12) % 12)}
                          aria-label="Mese precedente"
                          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#D4AF76]/25 text-[#B8C2BA] transition-colors hover:border-[#D4AF76]/60 hover:text-[#F4EFE6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76]"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelectedMonth((m) => (m + 1) % 12)}
                          aria-label="Mese successivo"
                          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#D4AF76]/25 text-[#B8C2BA] transition-colors hover:border-[#D4AF76]/60 hover:text-[#F4EFE6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76]"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-5 overflow-x-auto">
                      <table className="w-full border-collapse text-center font-mono text-sm tabular-nums">
                        <thead>
                          <tr className="text-xs text-[#B8C2BA]">
                            <th className="py-2 pr-3 text-left font-normal text-[#D4AF76]/75">
                              Sett.
                            </th>
                            <th className="py-2 font-medium text-[#D4AF76]">Lu</th>
                            <th className="py-2 font-medium">Ma</th>
                            <th className="py-2 font-medium text-[#D4AF76]">Me</th>
                            <th className="py-2 font-medium">Gi</th>
                            <th className="py-2 font-medium">Ve</th>
                            <th className="py-2 font-medium">Sa</th>
                            <th className="py-2 font-medium">Do</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/8">
                          {currentMonth.weeks.map((week) => (
                            <tr key={`${currentMonth.index}-${week.weekNum}`}>
                              <td className="py-3 pr-3 text-left text-xs text-[#B8C2BA]/70">
                                {String(week.weekNum).padStart(2, '0')}
                              </td>
                              {week.days.map((day, dIdx) => {
                                if (day === null) {
                                  return (
                                    <td key={dIdx} className="py-3">
                                      <span className="text-transparent">·</span>
                                    </td>
                                  );
                                }

                                const isoKey = `2027-${String(selectedMonth + 1).padStart(
                                  2,
                                  '0'
                                )}-${String(day).padStart(2, '0')}`;
                                const specialLabel = SPECIAL_DATES_2027[isoKey];
                                const isCupDay = isCupSessionDay(2027, selectedMonth, day);

                                return (
                                  <td key={dIdx} className="py-3">
                                    <span
                                      title={
                                        specialLabel ??
                                        (isCupDay ? 'Tappa Tasso Poker Cup (21:00)' : undefined)
                                      }
                                      className={`inline-flex h-8 w-8 items-center justify-center rounded-sm text-xs sm:text-sm ${
                                        specialLabel
                                          ? 'bg-[#D4AF76] font-bold text-[#071710]'
                                          : isCupDay
                                            ? 'border border-[#D4AF76]/45 bg-[#D4AF76]/14 font-semibold text-[#F4EFE6]'
                                            : 'text-[#B8C2BA]'
                                      }`}
                                    >
                                      {day}
                                    </span>
                                  </td>
                                );
                              })}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {monthSpecials.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-4 border-t border-white/10 pt-3 text-xs">
                        {monthSpecials.map(([iso, label]) => (
                          <span key={iso} className="text-[#D4AF76]">
                            <strong className="font-mono tabular-nums">
                              {Number(iso.split('-')[2])} {currentMonth.name}:
                            </strong>{' '}
                            <span className="text-[#F4EFE6]">{label}</span>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-[#B8C2BA]">
                    <span>
                      Riquadrati: lunedì e mercoledì di campionato · Oro pieno: eventi speciali e Tavolo Finale.
                    </span>
                    <button
                      type="button"
                      onClick={() => setPosterLightboxOpen(true)}
                      className="inline-flex items-center gap-1.5 font-medium text-[#D4AF76] transition-colors hover:text-[#E5C694] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76]"
                    >
                      <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Ingrandisci il calendario completo</span>
                    </button>
                  </div>
                </div>

                {/* Right: Sharp Preview Card of Official 2027 Poster */}
                <div className="flex flex-col justify-between rounded-sm border border-[#D4AF76]/20 bg-[#0C2318] p-5 sm:p-6 lg:col-span-5">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-medium text-[#F4EFE6]">
                        Edizione 2027 · Cornice dei Soci
                      </span>
                      <img
                        src={EAGLE_LOGO}
                        alt=""
                        aria-hidden="true"
                        className="h-7 w-7 object-contain"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => setPosterLightboxOpen(true)}
                      aria-label="Apri calendario 2027 ad alta definizione"
                      className="group relative mt-4 block w-full overflow-hidden rounded-sm border border-[#D4AF76]/25 bg-[#071710] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76]"
                    >
                      <img
                        src={CALENDAR_POSTER_URL}
                        alt="Calendario ufficiale 2027 Tasso Poker Club"
                        referrerPolicy="no-referrer"
                        className="aspect-[3780/2646] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-[#071710]/55 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <span className="inline-flex items-center gap-2 rounded-sm border border-[#D4AF76]/50 bg-[#071710]/95 px-4 py-2 text-xs font-semibold text-[#F4EFE6]">
                          <Maximize2 className="h-3.5 w-3.5 text-[#D4AF76]" aria-hidden="true" />
                          <span>Apri in Alta Definizione</span>
                        </span>
                      </div>
                    </button>

                    <p className="mt-4 text-xs leading-relaxed text-[#B8C2BA]">
                      Il manifesto annuale con tutti i 12 mesi del 2027 e le 30 carte personalizzate dei protagonisti del Tasso Poker Club.
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setPosterLightboxOpen(true)}
                      className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-sm bg-[#D4AF76] px-4 py-2 text-xs font-semibold text-[#071710] whitespace-nowrap transition-colors hover:bg-[#E5C694] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76]"
                    >
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Vedi Poster HD</span>
                    </button>
                    <a
                      href={CALENDAR_POSTER_URL}
                      download="Tasso_Poker_Club_Calendario_2027.png"
                      className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-sm border border-[#D4AF76]/30 px-4 py-2 text-xs font-medium text-[#F4EFE6] whitespace-nowrap transition-colors hover:border-[#D4AF76]/70 hover:text-[#D4AF76] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76]"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Scarica</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="manifesto"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="mt-10 rounded-sm border border-[#D4AF76]/20 bg-[#0C2318] p-4 sm:p-6"
              >
                <div className="overflow-hidden rounded-sm border border-[#D4AF76]/20 bg-white">
                  <img
                    src={CALENDAR_POSTER_URL}
                    alt="Manifesto Calendario 2027 Tasso Poker Club in alta definizione"
                    referrerPolicy="no-referrer"
                    onClick={() => setPosterLightboxOpen(true)}
                    className="w-full cursor-zoom-in object-contain"
                  />
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-xs text-[#B8C2BA]">
                  <span>Clicca sull&apos;immagine per aprirla a schermo intero.</span>
                  <a
                    href={CALENDAR_POSTER_URL}
                    download="Tasso_Poker_Club_Calendario_2027.png"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-sm bg-[#D4AF76] px-4 py-2 text-xs font-semibold text-[#071710] transition-colors hover:bg-[#E5C694]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Scarica Calendario 2027 HD</span>
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* SECTION 2: LE CARTE DEL CLUB — ALL 30 HIGH-DEF CROPPED PHOTOS */}
      <section
        id="carte"
        className="border-t border-[#D4AF76]/20 bg-[#071710] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-[#D4AF76] uppercase">
                Galleria fotografica
              </p>
              <h2 className="text-balance mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4EFE6] sm:text-4xl">
                Le 30 Carte del Tasso.
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#B8C2BA]">
                Tutte le foto ufficiali estratte in alta definizione dal calendario del club. Tocca una carta per ammirarla a schermo intero.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowAllCards((prev) => !prev)}
              className="inline-flex min-h-[42px] items-center justify-center rounded-sm border border-[#D4AF76]/35 bg-[#0C2318] px-5 py-2 text-xs font-semibold text-[#D4AF76] whitespace-nowrap shrink-0 transition-colors hover:border-[#D4AF76] hover:bg-[#D4AF76] hover:text-[#071710] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76]"
            >
              {showAllCards ? 'Mostra anteprima (10)' : 'Mostra tutte le 30 foto'}
            </button>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-5 lg:gap-4">
            {visibleCards.map((card, idx) => (
              <button
                key={card.id}
                type="button"
                onClick={() => setLightboxCardIdx(idx)}
                aria-label={`Ingrandisci ${card.label}`}
                className="group relative aspect-[212/312] overflow-hidden rounded-sm border border-[#D4AF76]/25 bg-[#05110B] shadow-md transition-transform duration-200 hover:-translate-y-1 hover:border-[#D4AF76]/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76]"
              >
                <img
                  src={card.src}
                  alt={card.label}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/75 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                <span className="pointer-events-none absolute bottom-2 right-2 font-mono text-[11px] font-medium tabular-nums text-[#F4EFE6] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  {String(card.id).padStart(2, '0')}/30
                </span>
              </button>
            ))}
          </div>

          {!showAllCards && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllCards(true)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#D4AF76] px-7 py-2.5 text-sm font-semibold text-[#071710] transition-colors hover:bg-[#E5C694] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76]"
              >
                Carica tutte le 30 carte del club
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CARD LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxCardIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={closeAllModals}
            role="dialog"
            aria-modal="true"
            aria-label="Visualizzazione carta ad alta definizione"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-md flex-col items-center"
            >
              <div className="mb-3 flex w-full items-center justify-between text-xs text-[#B8C2BA]">
                <span className="font-mono tabular-nums text-[#D4AF76]">
                  {String(CARD_FILES[lightboxCardIdx].id).padStart(2, '0')} / 30
                </span>
                <button
                  type="button"
                  onClick={closeAllModals}
                  aria-label="Chiudi anteprima"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 bg-[#0C2318] text-[#F4EFE6] transition-colors hover:border-[#D4AF76] hover:text-[#D4AF76]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative w-full overflow-hidden rounded-sm border border-[#D4AF76]/45 bg-[#071710] shadow-2xl">
                <img
                  src={CARD_FILES[lightboxCardIdx].src}
                  alt={CARD_FILES[lightboxCardIdx].label}
                  referrerPolicy="no-referrer"
                  className="aspect-[212/312] w-full object-contain"
                />
              </div>

              <div className="mt-4 flex w-full items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={prevCard}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-sm border border-[#D4AF76]/30 bg-[#0C2318] px-4 py-2 text-xs font-medium text-[#F4EFE6] transition-colors hover:border-[#D4AF76] hover:text-[#D4AF76]"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Precedente</span>
                </button>
                <button
                  type="button"
                  onClick={nextCard}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-sm border border-[#D4AF76]/30 bg-[#0C2318] px-4 py-2 text-xs font-medium text-[#F4EFE6] transition-colors hover:border-[#D4AF76] hover:text-[#D4AF76]"
                >
                  <span>Successiva</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FULL CALENDAR POSTER LIGHTBOX */}
      <AnimatePresence>
        {posterLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={closeAllModals}
            role="dialog"
            aria-modal="true"
            aria-label="Calendario Ufficiale 2027 in Alta Definizione"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-3 backdrop-blur-sm sm:p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[94vh] w-full max-w-6xl flex-col"
            >
              <div className="mb-3 flex items-center justify-between gap-4">
                <span className="font-display text-lg font-semibold text-[#F4EFE6]">
                  Calendario 2027 · Tasso Poker Club
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href={CALENDAR_POSTER_URL}
                    download="Tasso_Poker_Club_Calendario_2027.png"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm bg-[#D4AF76] px-3.5 py-2 text-xs font-semibold text-[#071710] transition-colors hover:bg-[#E5C694]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Scarica</span>
                  </a>
                  <button
                    type="button"
                    onClick={closeAllModals}
                    aria-label="Chiudi calendario"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 bg-[#0C2318] text-[#F4EFE6] transition-colors hover:border-[#D4AF76] hover:text-[#D4AF76]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="overflow-auto rounded-sm border border-[#D4AF76]/30 bg-white">
                <img
                  src={CALENDAR_POSTER_URL}
                  alt="Calendario Ufficiale 2027 Tasso Poker Club"
                  referrerPolicy="no-referrer"
                  className="mx-auto block max-h-[82vh] w-auto object-contain"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
