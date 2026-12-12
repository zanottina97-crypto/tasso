import { useState } from 'react';
import { Check, Clock, Copy, MapPin, MessageCircle, Phone } from 'lucide-react';

const CLUB_PHONE_DISPLAY = '+39 335 528 8778';
const CLUB_PHONE_E164 = '393355288778';

export function ContactsSection() {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [name, setName] = useState('');
  const [note, setNote] = useState('');

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(`+${CLUB_PHONE_E164}`);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      setCopiedPhone(false);
    }
  };

  const buildWhatsAppUrl = () => {
    const trimmedName = name.trim();
    const trimmedNote = note.trim();
    const parts = ['Ciao, vorrei informazioni sul Tasso Poker Club.'];
    if (trimmedName) parts.push(`Mi chiamo ${trimmedName}.`);
    if (trimmedNote) parts.push(trimmedNote);
    return `https://wa.me/${CLUB_PHONE_E164}?text=${encodeURIComponent(parts.join(' '))}`;
  };

  return (
    <section id="contatti" className="border-t border-[#D4AF76]/20 bg-[#081A12] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Club Contacts, Call & WhatsApp */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.16em] text-[#D4AF76] uppercase">
              Contatti &amp; Sede
            </p>
            <h2 className="text-balance mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4EFE6] sm:text-4xl">
              Passa a trovarci ad Azzano San Paolo.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#B8C2BA]">
              Il circolo è un ambiente riservato tra amici e appassionati. Scrivici su WhatsApp o chiamaci direttamente per informazioni sulle serate e sulla Tasso Poker Cup.
            </p>

            {/* Direct WhatsApp + Call Action Row */}
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${CLUB_PHONE_E164}?text=${encodeURIComponent(
                  'Ciao, vorrei informazioni sul Tasso Poker Club.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-sm bg-[#D4AF76] px-5 py-2.5 text-sm font-semibold text-[#071710] whitespace-nowrap transition-colors hover:bg-[#E5C694] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76] sm:flex-initial"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Apri WhatsApp</span>
              </a>

              <a
                href={`tel:+${CLUB_PHONE_E164}`}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#D4AF76]/35 px-5 py-2.5 text-sm font-medium text-[#F4EFE6] whitespace-nowrap transition-colors hover:border-[#D4AF76] hover:text-[#D4AF76] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76]"
              >
                <Phone className="h-4 w-4 text-[#D4AF76]" aria-hidden="true" />
                <span>Chiama</span>
              </a>
            </div>

            <div className="mt-8 space-y-5 border-t border-white/10 pt-6">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF76]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#B8C2BA]">Sede del circolo</p>
                  <p className="mt-0.5 text-sm font-medium text-[#F4EFE6]">
                    Azzano San Paolo · Bergamo
                  </p>
                  <p className="mt-0.5 text-xs text-[#B8C2BA]">
                    Indirizzo esatto comunicato ai soci confermati
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF76]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#B8C2BA]">Giorni e orari Tasso Poker Cup</p>
                  <p className="mt-0.5 text-sm font-medium text-[#F4EFE6] tabular-nums">
                    Lunedì e Mercoledì · Start 21:00 – Stop 02:30
                  </p>
                </div>
              </div>

              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF76]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#B8C2BA]">Telefono &amp; WhatsApp diretto</p>
                    <a
                      href={`tel:+${CLUB_PHONE_E164}`}
                      className="mt-0.5 block font-mono text-sm font-medium tabular-nums text-[#F4EFE6] transition-colors hover:text-[#D4AF76]"
                    >
                      {CLUB_PHONE_DISPLAY}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  aria-label="Copia numero di telefono"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-[#D4AF76]/25 px-3 py-1.5 text-xs font-medium text-[#B8C2BA] whitespace-nowrap shrink-0 transition-colors hover:border-[#D4AF76]/60 hover:text-[#F4EFE6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76]"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#D4AF76]" aria-hidden="true" />
                      <span>Copiato</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copia</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Direct WhatsApp Message Composer (no email) */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-[#D4AF76]/20 bg-[#0C2318] p-6 sm:p-8">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#F4EFE6]">
                  Messaggio diretto su WhatsApp
                </h3>
                <p className="mt-1 text-xs text-[#B8C2BA]">
                  Scrivi qui il tuo messaggio e premi il pulsante: si aprirà direttamente la chat WhatsApp con il numero del circolo ({CLUB_PHONE_DISPLAY}).
                </p>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <label htmlFor="wa-name" className="block text-xs font-medium text-[#B8C2BA]">
                    Il tuo nome (facoltativo)
                  </label>
                  <input
                    id="wa-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Es. Marco"
                    className="mt-1.5 min-h-[44px] w-full rounded-sm border border-white/12 bg-[#071710] px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#B8C2BA]/45 transition-colors focus:border-[#D4AF76] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="wa-note" className="block text-xs font-medium text-[#B8C2BA]">
                    Messaggio (facoltativo)
                  </label>
                  <textarea
                    id="wa-note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Es. Vorrei prenotare un posto per lunedì sera o avere info sulla Tasso Poker Cup..."
                    className="mt-1.5 w-full rounded-sm border border-white/12 bg-[#071710] px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#B8C2BA]/45 transition-colors focus:border-[#D4AF76] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <span className="font-mono text-xs text-[#D4AF76] tabular-nums">
                    WhatsApp: {CLUB_PHONE_DISPLAY}
                  </span>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#D4AF76] px-6 py-2.5 text-sm font-semibold text-[#071710] whitespace-nowrap transition-colors duration-200 hover:bg-[#E5C694] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C2318]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Invia su WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
