import { useState, type MouseEvent } from 'react';
import { ArrowDownRight, Trophy } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

const QUATTRO_ASSI_IMG = '/src/assets/images/hero_quattro_assi_1796993974299.jpg';

export function Hero() {
  const [imgError, setImgError] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 20 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);

  const handlePointerMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-64px)] items-center overflow-hidden bg-[radial-gradient(ellipse_at_70%_40%,#113122_0%,#071710_58%,#040F0A_100%)] py-14 sm:py-20"
    >
      {/* Subtle architectural felt dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(rgba(212,175,118,0.16)_1px,transparent_1px)] [background-size:28px_28px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Right Visual Anchor: Crisp High-Res Four Aces Photography */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center lg:order-2 lg:col-span-5 lg:justify-end"
          >
            <div
              onMouseMove={handlePointerMove}
              onMouseLeave={handlePointerLeave}
              className="perspective-[900px] w-full max-w-[310px] sm:max-w-[370px] lg:max-w-[420px]"
            >
              <motion.div
                style={{ rotateX, rotateY }}
                className="relative aspect-square overflow-hidden rounded-sm border border-[#D4AF76]/35 bg-[#071710] p-2.5 shadow-[0_28px_70px_-16px_rgba(0,0,0,0.9)]"
              >
                <div className="relative h-full w-full overflow-hidden rounded-xs border border-[#D4AF76]/20 bg-[#05110C]">
                  {!imgError ? (
                    <img
                      src={QUATTRO_ASSI_IMG}
                      alt="Quattro Assi sul tavolo verde del Tasso Poker Club"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#0C2318] p-6 text-center">
                      <span className="font-display text-3xl font-semibold text-[#D4AF76]">
                        A♠ A♥ A♦ A♣
                      </span>
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071710]/65 via-transparent to-transparent" />
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Left Column: Clean Kicker, Slogan & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="text-center lg:order-1 lg:col-span-7 lg:text-left"
          >
            <p className="text-xs font-medium tracking-[0.18em] text-[#D4AF76] uppercase sm:text-[13px]">
              Azzano San Paolo <span aria-hidden="true" className="mx-1.5 text-[#D4AF76]/50">·</span> Texas Hold&apos;em <span aria-hidden="true" className="mx-1.5 text-[#D4AF76]/50">·</span> Poker
            </p>

            <h1 className="text-balance mt-5 font-display text-[clamp(2.5rem,5vw,4.35rem)] font-semibold leading-[1.04] tracking-tight text-[#F4EFE6]">
              La mano giusta,{' '}
              <span className="italic font-medium text-[#D4AF76]">al tavolo giusto.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-[#B8C2BA] sm:text-base lg:mx-0">
              <strong className="font-medium text-[#F4EFE6]">Tasso Poker Club</strong> è il circolo privato di Azzano San Paolo nato da un gruppo di amici uniti dalla passione per il Texas Hold&apos;em. Un ambiente riservato dove stile, rispetto e spirito sportivo guidano ogni mano.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
              <a
                href="#poker-cup"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm bg-[#D4AF76] px-7 py-3 text-sm font-semibold tracking-wide text-[#071710] whitespace-nowrap transition-colors duration-200 hover:bg-[#E5C694] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071710] sm:w-auto"
              >
                <Trophy className="h-4 w-4" aria-hidden="true" />
                <span>Tasso Poker Cup 2027</span>
              </a>

              <a
                href="#contatti"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm border border-[#D4AF76]/30 px-6 py-3 text-sm font-medium text-[#F4EFE6] whitespace-nowrap transition-colors duration-200 hover:border-[#D4AF76]/70 hover:text-[#D4AF76] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76] sm:w-auto"
              >
                <span>Contatti &amp; Sede</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
