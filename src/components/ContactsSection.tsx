import { useState, type FormEvent } from 'react';
import { Check, Clock, Copy, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';

const CLUB_EMAIL = 'info@tassopokerclub.it';
const CLUB_PHONE_DISPLAY = '333 528 8778';
const CLUB_PHONE_E164 = '393335288778';

export function ContactsSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = name.trim();
    const trimmedContact = contact.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Inserisci il tuo nome o soprannome per essere ricontattato.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneDigits = trimmedContact.replace(/\D/g, '');
    if (!emailRegex.test(trimmedContact) && phoneDigits.length < 8) {
      setErrorMsg('Inserisci un indirizzo email valido oppure un numero di telefono.');
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setContact('');
    setMessage('');
    setErrorMsg('');
    setSubmitted(false);
  };

  return (
    <section id="contatti" className="border-t border-[#D4AF76]/20 bg-[#081A12] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Club Contacts & WhatsApp */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.16em] text-[#D4AF76] uppercase">
              Contatti &amp; Sede
            </p>
            <h2 className="text-balance mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4EFE6] sm:text-4xl">
              Passa a trovarci ad Azzano San Paolo.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#B8C2BA]">
              Il circolo è un ambiente riservato tra amici e appassionati. Scrivici su WhatsApp o chiamaci per informazioni sulle serate e sulla Tasso Poker Cup.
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
                <span>Scrivici su WhatsApp</span>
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
                    <p className="text-xs text-[#B8C2BA]">Telefono &amp; WhatsApp</p>
                    <a
                      href={`tel:+${CLUB_PHONE_E164}`}
                      className="mt-0.5 block font-mono text-sm font-medium tabular-nums text-[#F4EFE6] transition-colors hover:text-[#D4AF76]"
                    >
                      +39 {CLUB_PHONE_DISPLAY}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(CLUB_PHONE_DISPLAY, 'phone')}
                  aria-label="Copia numero di telefono"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-[#D4AF76]/25 px-3 py-1.5 text-xs font-medium text-[#B8C2BA] whitespace-nowrap shrink-0 transition-colors hover:border-[#D4AF76]/60 hover:text-[#F4EFE6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76]"
                >
                  {copiedField === 'phone' ? (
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

              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF76]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#B8C2BA]">Posta elettronica</p>
                    <a
                      href={`mailto:${CLUB_EMAIL}`}
                      className="mt-0.5 block text-sm font-medium text-[#F4EFE6] transition-colors hover:text-[#D4AF76]"
                    >
                      {CLUB_EMAIL}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(CLUB_EMAIL, 'email')}
                  aria-label="Copia indirizzo email"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-[#D4AF76]/25 px-3 py-1.5 text-xs font-medium text-[#B8C2BA] whitespace-nowrap shrink-0 transition-colors hover:border-[#D4AF76]/60 hover:text-[#F4EFE6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76]"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#D4AF76]" aria-hidden="true" />
                      <span>Copiata</span>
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

          {/* Right Column: Minimalist Request Form */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-[#D4AF76]/20 bg-[#0C2318] p-6 sm:p-8">
              {submitted ? (
                <div className="py-8 text-center sm:py-10">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-sm border border-[#D4AF76]/40 bg-[#071710] text-[#D4AF76]">
                    <Check className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-[#F4EFE6]">
                    Richiesta registrata
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#B8C2BA]">
                    Grazie <span className="text-[#F4EFE6]">{name}</span>. Ti ricontatteremo al più presto su{' '}
                    <span className="text-[#F4EFE6]">{contact}</span> per darti tutte le informazioni sul circolo.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#D4AF76]/35 px-5 py-2 text-xs font-medium text-[#D4AF76] transition-colors hover:bg-[#D4AF76]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76]"
                  >
                    Invia un altro messaggio
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#F4EFE6]">
                      Scrivici in privato
                    </h3>
                    <p className="mt-1 text-xs text-[#B8C2BA]">
                      Lascia un recapito per ricevere informazioni sulle serate o presentarti al club.
                    </p>
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-sm border border-red-400/35 bg-red-950/30 px-4 py-3 text-xs text-red-200"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="club-name" className="block text-xs font-medium text-[#B8C2BA]">
                        Nome e cognome
                      </label>
                      <input
                        id="club-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Es. Marco Rossi"
                        required
                        className="mt-1.5 min-h-[44px] w-full rounded-sm border border-white/12 bg-[#071710] px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#B8C2BA]/45 transition-colors focus:border-[#D4AF76] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="club-contact" className="block text-xs font-medium text-[#B8C2BA]">
                        Telefono o Email
                      </label>
                      <input
                        id="club-contact"
                        type="text"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="333... oppure nome@email.it"
                        required
                        className="mt-1.5 min-h-[44px] w-full rounded-sm border border-white/12 bg-[#071710] px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#B8C2BA]/45 transition-colors focus:border-[#D4AF76] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="club-message" className="block text-xs font-medium text-[#B8C2BA]">
                      Messaggio (facoltativo)
                    </label>
                    <textarea
                      id="club-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Presentati in breve o indica chi ti ha segnalato il circolo..."
                      className="mt-1.5 w-full rounded-sm border border-white/12 bg-[#071710] px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#B8C2BA]/45 transition-colors focus:border-[#D4AF76] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-xs text-[#B8C2BA]">
                      Risposta riservata da parte degli organizzatori.
                    </span>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#D4AF76] px-6 py-2.5 text-sm font-semibold text-[#071710] whitespace-nowrap transition-colors duration-200 hover:bg-[#E5C694] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C2318]"
                    >
                      <span>Invia richiesta</span>
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
