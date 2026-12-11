import { useState } from 'react';
import { CalendarDays, Clock, Coins, Trophy, Users } from 'lucide-react';

const EAGLE_LOGO = '/assets/tasso-eagle-logo.png';

type CupTab = 'regolamento' | 'punteggi' | 'stagione';

export function TassoPokerCup() {
  const [activeTab, setActiveTab] = useState<CupTab>('regolamento');
  const [buyIns, setBuyIns] = useState<number>(27);

  // Mathematically grounded in the PDF rules:
  // 18 buy-in -> 1° = 30 pt | 27 buy-in -> 1° = 39 pt | 36 buy-in -> 1° = 48 pt (exact +1 pt per buy-in)
  // Last 3 positions = 5 pt; +1 pt per position climbed up to 6th place => 6° = buyIns - 3 pt
  const firstPlacePoints = buyIns + 12;
  const sixthPlacePoints = buyIns - 3;

  return (
    <section
      id="poker-cup"
      className="border-t border-[#D4AF76]/20 bg-[#081A12] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Official Cup Header matching PDF */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#D4AF76]/20 pb-10 lg:flex-row lg:items-end">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <img
              src={EAGLE_LOGO}
              alt="Stemma ufficiale Tasso Poker Club"
              referrerPolicy="no-referrer"
              className="h-24 w-24 shrink-0 object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.65)] sm:h-28 sm:w-28"
            />
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#D4AF76] uppercase">
                Tasso Poker Club <span aria-hidden="true" className="mx-1.5 text-[#D4AF76]/50">·</span> Prima Edizione
              </p>
              <h2 className="text-balance mt-1.5 font-display text-4xl font-semibold tracking-tight text-[#F4EFE6] sm:text-5xl">
                Tasso Poker Cup <span className="text-[#D4AF76] tabular-nums">2027</span>
              </h2>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#B8C2BA]">
                Benvenuti alla prima edizione della <strong className="font-medium text-[#F4EFE6]">TASSO POKER CUP 2027</strong>, il campionato del Tasso Poker Club che premierà costanza, abilità e risultati dei propri giocatori.
              </p>
            </div>
          </div>

          {/* Interactive Section Switcher */}
          <div
            role="tablist"
            aria-label="Dettagli Tasso Poker Cup 2027"
            className="inline-flex w-full overflow-x-auto rounded-sm border border-[#D4AF76]/25 bg-[#05110B] p-1 lg:w-auto shrink-0"
          >
            {(
              [
                { id: 'regolamento', label: 'Struttura & Classifica' },
                { id: 'punteggi', label: 'Punti & Premi Anno' },
                { id: 'stagione', label: '3 Edizioni & Eventi' },
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[42px] flex-1 rounded-sm px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76] lg:flex-initial ${
                    active
                      ? 'bg-[#D4AF76] text-[#071710] font-semibold'
                      : 'text-[#B8C2BA] hover:text-[#F4EFE6]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: PROGRAMMAZIONE, BUY-IN & CLASSIFICA GENERALE */}
        {activeTab === 'regolamento' && (
          <div className="mt-10 space-y-6">
            {/* Two Top Cards: Programmazione & Buy-in */}
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Programmazione e Orari */}
              <div className="rounded-sm border border-[#D4AF76]/20 bg-[#0C2318] p-6 sm:p-8">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold tracking-[0.14em] text-[#D4AF76] uppercase">
                    Programmazione e Orari · 27 Tappe
                  </p>
                  <Clock className="h-4 w-4 text-[#D4AF76]/80" aria-hidden="true" />
                </div>

                <dl className="mt-5 space-y-3.5 text-sm leading-relaxed">
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4 border-b border-white/8 pb-2.5">
                    <dt className="text-[#B8C2BA]">Giorni di gioco</dt>
                    <dd className="font-semibold text-[#F4EFE6]">Ogni lunedì e mercoledì</dd>
                  </div>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4 border-b border-white/8 pb-2.5">
                    <dt className="text-[#B8C2BA]">Periodo 1ª Edizione</dt>
                    <dd className="font-semibold text-[#F4EFE6] tabular-nums">
                      11 gennaio – 14 aprile 2027
                    </dd>
                  </div>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4 border-b border-white/8 pb-2.5">
                    <dt className="text-[#B8C2BA]">Inizio (START) / Termine (STOP)</dt>
                    <dd className="font-mono font-medium text-[#D4AF76] tabular-nums">
                      Ore 21:00 – Ore 02:30
                    </dd>
                  </div>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4 border-b border-white/8 pb-2.5">
                    <dt className="text-[#B8C2BA]">Tavolo Finale</dt>
                    <dd className="font-semibold text-[#F4EFE6] tabular-nums">
                      Giovedì 15 aprile 2027
                    </dd>
                  </div>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4 pt-0.5">
                    <dt className="text-[#B8C2BA]">Due pause previste</dt>
                    <dd className="font-medium text-[#F4EFE6] tabular-nums">
                      1ª pausa 8 min + 2ª pausa 7 min
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Buy-in e Struttura di Gioco */}
              <div className="rounded-sm border border-[#D4AF76]/20 bg-[#0C2318] p-6 sm:p-8">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold tracking-[0.14em] text-[#D4AF76] uppercase">
                    Buy-in e Struttura di Gioco
                  </p>
                  <Coins className="h-4 w-4 text-[#D4AF76]/80" aria-hidden="true" />
                </div>

                <dl className="mt-5 space-y-3.5 text-sm leading-relaxed">
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4 border-b border-white/8 pb-2.5">
                    <dt className="text-[#B8C2BA]">Buy-in</dt>
                    <dd className="font-mono text-base font-semibold text-[#D4AF76] tabular-nums">
                      € 70
                    </dd>
                  </div>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4 border-b border-white/8 pb-2.5">
                    <dt className="text-[#B8C2BA]">Ante</dt>
                    <dd className="font-semibold text-[#F4EFE6]">Non previsto (No Ante)</dd>
                  </div>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4 border-b border-white/8 pb-2.5">
                    <dt className="text-[#B8C2BA]">Stack iniziale puntuali (entro ore 21:45)</dt>
                    <dd className="font-mono font-semibold text-[#F4EFE6] tabular-nums">
                      35.000 chips
                    </dd>
                  </div>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4 border-b border-white/8 pb-2.5">
                    <dt className="text-[#B8C2BA]">Per chi si siede dopo le 21:45</dt>
                    <dd className="font-mono font-medium text-[#F4EFE6] tabular-nums">
                      32.000 chips
                    </dd>
                  </div>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4 pt-0.5">
                    <dt className="text-[#B8C2BA]">Re-buy (uno solo per giocatore)</dt>
                    <dd className="font-medium text-[#F4EFE6] tabular-nums">
                      35.000 chips · fino alle 23:00 circa
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Classifica Generale & Contributo */}
            <div className="rounded-sm border border-[#D4AF76]/20 bg-[#0C2318] p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#D4AF76] uppercase">
                Classifica Generale del Campionato
              </p>
              <p className="mt-3 max-w-4xl text-[15px] leading-relaxed text-[#B8C2BA]">
                Per questa edizione viene introdotto un sistema di classifica semplice e trasparente.{' '}
                <strong className="font-medium text-[#F4EFE6]">
                  Non esistono più scarti obbligatori, presenze minime, bonus o medie punti.
                </strong>{' '}
                La classifica generale si basa esclusivamente sui punti conquistati durante le gare.
              </p>

              <h3 className="mt-6 font-display text-2xl font-semibold italic text-[#D4AF76]">
                Come funziona?
              </h3>

              <div className="mt-4 grid gap-6 border-t border-[#D4AF76]/20 pt-5 md:grid-cols-2">
                <div>
                  <h4 className="text-sm font-semibold text-[#F4EFE6]">Meno di 24 gare</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#B8C2BA]">
                    Vengono conteggiati tutti i punti ottenuti nelle serate disputate. Ad esempio, partecipando a 14, 15 o 16 gare, saranno considerati tutti i rispettivi risultati.
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#F4EFE6]">Più di 24 gare</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#B8C2BA]">
                    Verranno conteggiati automaticamente soltanto i tuoi{' '}
                    <strong className="font-medium text-[#F4EFE6]">24 migliori piazzamenti</strong>, mentre i risultati peggiori non contribuiranno alla classifica.
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="text-xs font-semibold tracking-[0.12em] text-[#D4AF76] uppercase">
                  Contributo destinato alla classifica
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#B8C2BA]">
                  Il contributo massimo individuale destinato alla classifica generale è fissato in{' '}
                  <strong className="font-mono text-[#F4EFE6] tabular-nums">€ 240</strong>. Per chi partecipa a più di 25 gare è previsto lo{' '}
                  <strong className="font-medium text-[#F4EFE6]">scorporo di € 10 per ogni gara (25, 26, 27)</strong>.
                </p>
              </div>
            </div>

            {/* Banner Finale Pagina 1 */}
            <div className="rounded-sm border border-[#D4AF76]/45 bg-[#071710] px-6 py-6 text-center">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#D4AF76] uppercase">
                La sfida è aperta!
              </p>
              <p className="mt-1.5 text-sm text-[#B8C2BA]">
                È il momento di prepararsi, conquistare punti e scalare la classifica!
              </p>
              <p className="mt-2 font-display text-2xl font-semibold text-[#F4EFE6] sm:text-3xl">
                TASSO POKER CUP 2027 – <span className="italic text-[#D4AF76]">il campionato ha inizio!</span>
              </p>
            </div>
          </div>
        )}

        {/* TAB 2: SISTEMA PUNTI & PLAYERS OF THE YEAR */}
        {activeTab === 'punteggi' && (
          <div className="mt-10 space-y-6">
            {/* Sistema Ufficiale Punti */}
            <div className="rounded-sm border border-[#D4AF76]/20 bg-[#0C2318] p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#D4AF76] uppercase">
                Sistema Ufficiale di Assegnazione dei Punti
              </p>
              <p className="mt-2 text-sm text-[#B8C2BA]">
                Il tuo punteggio dipende dal numero di buy-in del torneo (<span className="font-mono text-[#F4EFE6] tabular-nums">da 18 a 36</span>) e dalla tua posizione finale.
              </p>

              {/* 3 Principi Punti */}
              <div className="mt-6 grid gap-6 border-y border-[#D4AF76]/20 py-6 md:grid-cols-3">
                <div>
                  <p className="font-display text-3xl font-semibold text-[#D4AF76] tabular-nums">
                    5 pt
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#B8C2BA]">
                    <strong className="text-[#F4EFE6]">Minimo garantito per tutti:</strong> ultime 3 posizioni di ogni torneo.
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl font-semibold text-[#D4AF76] tabular-nums">
                    +1 pt
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#B8C2BA]">
                    <strong className="text-[#F4EFE6]">Scalata:</strong> per ogni posizione risalita fino al 6°, con bonus Top 5 e Podio.
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl font-semibold text-[#D4AF76] tabular-nums">
                    +1 pt
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#B8C2BA]">
                    <strong className="text-[#F4EFE6]">Più siamo, più vinci:</strong> ogni buy-in in più dà +1 punto a tutte le posizioni.
                  </p>
                </div>
              </div>

              {/* Esempi Ufficiali 1° Posto + Simulatore Interattivo Buy-in */}
              <div className="mt-6">
                <p className="text-xs font-semibold tracking-[0.12em] text-[#D4AF76] uppercase">
                  Esempi ufficiali per il 1° posto
                </p>

                <div className="mt-3 grid gap-4 sm:grid-cols-3">
                  {[
                    { bi: 18, pts: 30 },
                    { bi: 27, pts: 39 },
                    { bi: 36, pts: 48 },
                  ].map((ex) => (
                    <button
                      key={ex.bi}
                      type="button"
                      onClick={() => setBuyIns(ex.bi)}
                      className={`rounded-sm border p-4 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76] ${
                        buyIns === ex.bi
                          ? 'border-[#D4AF76] bg-[#071710]'
                          : 'border-white/10 bg-[#071710]/70 hover:border-[#D4AF76]/45'
                      }`}
                    >
                      <p className="text-xs text-[#B8C2BA]">
                        Con <span className="font-mono tabular-nums">{ex.bi}</span> buy-in
                      </p>
                      <p className="mt-1 font-display text-3xl font-semibold text-[#D4AF76] tabular-nums">
                        {ex.pts} punti
                      </p>
                    </button>
                  ))}
                </div>

                {/* Interactive Buy-in Explorer (18..36) */}
                <div className="mt-6 rounded-sm border border-white/10 bg-[#071710]/80 p-5">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <label
                        htmlFor="buyin-slider"
                        className="text-xs font-semibold tracking-wide text-[#F4EFE6] uppercase"
                      >
                        Simulatore Buy-in della serata
                      </label>
                      <p className="mt-0.5 text-xs text-[#B8C2BA]">
                        Scegli il numero di partecipanti da 18 a 36 per vedere i punti garantiti.
                      </p>
                    </div>
                    <span className="font-mono text-lg font-semibold text-[#D4AF76] tabular-nums">
                      {buyIns} buy-in
                    </span>
                  </div>

                  <input
                    id="buyin-slider"
                    type="range"
                    min={18}
                    max={36}
                    value={buyIns}
                    onChange={(e) => setBuyIns(Number(e.target.value))}
                    className="mt-4 h-2 w-full cursor-pointer accent-[#D4AF76]"
                  />

                  <div className="mt-4 grid gap-3 border-t border-white/10 pt-4 text-center sm:grid-cols-3">
                    <div>
                      <p className="text-xs text-[#B8C2BA]">Ultime 3 posizioni</p>
                      <p className="mt-0.5 font-mono text-base font-semibold text-[#F4EFE6] tabular-nums">
                        5 pt
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#B8C2BA]">6° posto (scalata +1)</p>
                      <p className="mt-0.5 font-mono text-base font-semibold text-[#F4EFE6] tabular-nums">
                        {sixthPlacePoints} pt
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#D4AF76]">1° posto</p>
                      <p className="mt-0.5 font-mono text-base font-semibold text-[#D4AF76] tabular-nums">
                        {firstPlacePoints} pt
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Players of the Year (Gold Highlight Card matching Page 2 of PDF) */}
            <div className="rounded-sm border border-[#E5C694] bg-[#C9A23F] p-6 text-[#141A14] sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-bold tracking-[0.16em] text-[#141A14] uppercase">
                  Players of the Year
                </p>
                <Trophy className="h-5 w-5 text-[#141A14]" aria-hidden="true" />
              </div>

              <p className="mt-3 max-w-3xl text-sm leading-relaxed font-medium text-[#1D241C]">
                Durante ogni serata verranno accantonati <strong>€ 5</strong> dal montepremi della classifica finale, per creare un premio aggiuntivo dedicato ai migliori giocatori della stagione.
              </p>

              <div className="mt-6 grid gap-6 border-y border-[#141A14]/15 py-6 sm:grid-cols-3">
                <div>
                  <p className="font-display text-4xl font-bold text-[#141A14] tabular-nums">
                    € 200
                  </p>
                  <p className="mt-1 text-xs font-bold tracking-wider text-[#1D241C] uppercase">
                    1° Classificato
                  </p>
                </div>
                <div>
                  <p className="font-display text-4xl font-bold text-[#141A14] tabular-nums">
                    € 150
                  </p>
                  <p className="mt-1 text-xs font-bold tracking-wider text-[#1D241C] uppercase">
                    2° Classificato
                  </p>
                </div>
                <div>
                  <p className="font-display text-4xl font-bold text-[#141A14] tabular-nums">
                    € 70
                  </p>
                  <p className="mt-1 text-xs font-bold tracking-wider text-[#1D241C] uppercase">
                    3° Classificato
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-1.5 text-sm text-[#141A14]">
                <p>
                  <strong>Totale premi: € 420.</strong> Assegnato sulla migliore media punti, calcolata sui <strong>50 migliori piazzamenti</strong> dell&apos;anno.
                </p>
                <p>
                  <strong>Requisito obbligatorio:</strong> almeno <strong>75 gare</strong> nell&apos;intera stagione 2027.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: STAGIONE 2027 — 3 EDIZIONI & 3 GRANDI EVENTI SPECIALI */}
        {activeTab === 'stagione' && (
          <div className="mt-10 rounded-sm border border-[#D4AF76]/20 bg-[#0C2318] p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#D4AF76] uppercase">
                  Stagione Tasso Poker Cup 2027
                </p>
                <p className="mt-2 text-sm text-[#B8C2BA]">
                  Si gioca come sempre ogni <strong className="text-[#F4EFE6]">lunedì e mercoledì</strong> con{' '}
                  <strong className="text-[#F4EFE6]">3 Edizioni</strong> e{' '}
                  <strong className="text-[#F4EFE6]">3 Grandi Eventi Speciali</strong>.
                </p>
              </div>
              <CalendarDays className="h-5 w-5 shrink-0 text-[#D4AF76]" aria-hidden="true" />
            </div>

            <div className="mt-7 grid gap-8 border-t border-[#D4AF76]/20 pt-7 md:grid-cols-2">
              {/* 3 Edizioni */}
              <div>
                <h3 className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#D4AF76] uppercase">
                  <Users className="h-4 w-4" aria-hidden="true" />
                  <span>Il Campionato (3 Edizioni)</span>
                </h3>
                <ul className="mt-4 space-y-4">
                  <li className="flex items-baseline justify-between gap-4 border-b border-white/8 pb-3 text-sm">
                    <span className="font-semibold text-[#F4EFE6]">1ª Edizione (27 tappe)</span>
                    <span className="font-mono text-xs text-[#D4AF76] tabular-nums sm:text-sm">
                      11 gennaio – 14 aprile
                    </span>
                  </li>
                  <li className="flex items-baseline justify-between gap-4 border-b border-white/8 pb-3 text-sm">
                    <span className="font-semibold text-[#F4EFE6]">2ª Edizione (27 tappe)</span>
                    <span className="font-mono text-xs text-[#D4AF76] tabular-nums sm:text-sm">
                      19 aprile – 19 luglio
                    </span>
                  </li>
                  <li className="flex items-baseline justify-between gap-4 pb-1 text-sm">
                    <span className="font-semibold text-[#F4EFE6]">3ª Edizione (30 tappe)</span>
                    <span className="font-mono text-xs text-[#D4AF76] tabular-nums sm:text-sm">
                      1° settembre – 15 dicembre
                    </span>
                  </li>
                </ul>
              </div>

              {/* 3 Grandi Eventi Speciali */}
              <div>
                <h3 className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#D4AF76] uppercase">
                  <Trophy className="h-4 w-4" aria-hidden="true" />
                  <span>I 3 Eventi Speciali</span>
                </h3>
                <ul className="mt-4 space-y-4">
                  <li className="flex items-baseline justify-between gap-4 border-b border-white/8 pb-3 text-sm">
                    <span className="font-mono font-semibold text-[#D4AF76] tabular-nums">
                      6 gennaio 2027
                    </span>
                    <span className="font-medium text-[#F4EFE6]">Main Event · Epifania</span>
                  </li>
                  <li className="flex items-baseline justify-between gap-4 border-b border-white/8 pb-3 text-sm">
                    <span className="font-mono font-semibold text-[#D4AF76] tabular-nums">
                      29 marzo 2027
                    </span>
                    <span className="font-medium text-[#F4EFE6]">Super Tecnico · Omaha</span>
                  </li>
                  <li className="flex items-baseline justify-between gap-4 pb-1 text-sm">
                    <span className="font-mono font-semibold text-[#D4AF76] tabular-nums">
                      18 dicembre 2027
                    </span>
                    <span className="font-medium text-[#F4EFE6]">Torneo di Natale</span>
                  </li>
                </ul>
                <a
                  href="#eventi-speciali"
                  className="mt-5 inline-block text-xs font-semibold text-[#D4AF76] transition-colors hover:text-[#E5C694]"
                >
                  Vedi le locandine degli Eventi Speciali →
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
