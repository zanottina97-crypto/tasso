const EAGLE_LOGO = '/assets/tasso-eagle-logo.png';

export function Footer() {
  return (
    <footer className="border-t border-[#D4AF76]/20 bg-[#05100B] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-3.5">
          <img
            src={EAGLE_LOGO}
            alt="Logo Tasso Poker Club"
            referrerPolicy="no-referrer"
            className="h-11 w-11 object-contain shrink-0"
          />
          <div>
            <p className="font-display text-lg font-semibold text-[#F4EFE6]">
              Tasso Poker Club
            </p>
            <p className="mt-0.5 text-xs text-[#B8C2BA]">
              Azzano San Paolo, Bergamo · Circolo privato ricreativo tra amici
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-[#B8C2BA]">
          <a href="#top" className="transition-colors hover:text-[#F4EFE6]">
            Inizio
          </a>
          <a href="#poker-cup" className="transition-colors hover:text-[#F4EFE6]">
            Poker Cup 2027
          </a>
          <a href="#eventi-speciali" className="transition-colors hover:text-[#F4EFE6]">
            Eventi Speciali
          </a>
          <a href="#circolo" className="transition-colors hover:text-[#F4EFE6]">
            Il Circolo
          </a>
          <a href="#calendario" className="transition-colors hover:text-[#F4EFE6]">
            Calendario 2027
          </a>
          <a href="#carte" className="transition-colors hover:text-[#F4EFE6]">
            Le Carte
          </a>
          <a href="#contatti" className="transition-colors hover:text-[#F4EFE6]">
            Contatti
          </a>
          <span className="tabular-nums text-[#B8C2BA]/70">
            © {new Date().getFullYear()} Tasso Poker Club
          </span>
        </div>
      </div>
    </footer>
  );
}
