import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

const EAGLE_LOGO = '/assets/tasso-eagle-logo.png';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Poker Cup 2027', href: '#poker-cup' },
    { label: 'Eventi Speciali', href: '#eventi-speciali' },
    { label: 'Calendario', href: '#calendario' },
    { label: 'Le Carte', href: '#carte' },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#D4AF76]/20 bg-[#071710]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark with transparent Eagle Crest */}
        <a
          href="#top"
          className="flex items-center gap-2.5 font-display text-xl font-semibold tracking-tight text-[#F4EFE6] whitespace-nowrap shrink-0 transition-colors hover:text-[#D4AF76] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76] rounded-sm sm:text-2xl"
        >
          <img
            src={EAGLE_LOGO}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="h-9 w-9 object-contain shrink-0 drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]"
          />
          <span>Tasso Poker Club</span>
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Navigazione principale"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#B8C2BA]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#F4EFE6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76] rounded-sm after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#D4AF76] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contatti"
            className="hidden sm:inline-flex items-center justify-center rounded-sm border border-[#D4AF76]/60 bg-[#D4AF76] px-4 py-2 text-xs font-semibold tracking-wide text-[#071710] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#E5C694] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071710]"
          >
            Contatti
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Chiudi menu' : 'Apri menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#D4AF76]/25 text-[#F4EFE6] transition-colors hover:border-[#D4AF76]/60 hover:text-[#D4AF76] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-[#D4AF76]/20 bg-[#0A1E15] px-4 py-5 md:hidden"
          >
            <nav aria-label="Menu mobile" className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="flex min-h-[44px] items-center border-b border-white/8 px-2 text-base font-medium text-[#F4EFE6] transition-colors hover:text-[#D4AF76]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contatti"
                onClick={handleLinkClick}
                className="mt-4 flex min-h-[44px] items-center justify-center rounded-sm bg-[#D4AF76] px-4 py-2.5 text-sm font-semibold text-[#071710] transition-colors hover:bg-[#E5C694]"
              >
                Contatti &amp; Sede
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
