import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { PHOTOGRAPHER_PORTRAIT, SITE_CONFIG } from '../data/gallery';
import { ViewfinderBrackets } from './ViewfinderBrackets';

interface HeroProps {
  introFinished: boolean;
  onOpenBooking: () => void;
}

export function Hero({ introFinished, onOpenBooking }: HeroProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-screen w-full items-end overflow-hidden bg-[#101010] pt-28 pb-16 sm:pb-24"
    >
      {/* Arunadesh's Actual Canon Camera Portrait */}
      <motion.div
        initial={{ scale: 1.05, opacity: 0.6 }}
        animate={
          introFinished
            ? { scale: 1, opacity: 1 }
            : { scale: 1.05, opacity: 0.6 }
        }
        transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img
          src={PHOTOGRAPHER_PORTRAIT}
          alt="Arunadesh V.C. looking through his Canon camera"
          className="h-full w-full object-cover object-[58%_28%] sm:object-center brightness-[0.68] contrast-[1.04]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/45 to-[#101010]/65"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#101010]/92 via-[#101010]/40 to-transparent"
        />
      </motion.div>

      {/* Subtle Viewfinder Brackets */}
      <div className="pointer-events-none absolute inset-6 sm:inset-10 lg:inset-14">
        <ViewfinderBrackets size="md" tone="muted" />
      </div>

      {/* Hero Editorial Copy */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={introFinished ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] tracking-[0.28em] uppercase text-[#B49A73]"
            >
              <span>{SITE_CONFIG.locationBadge}</span>
              <span className="h-[1px] w-6 bg-[#B49A73]/50" />
              <span>{SITE_CONFIG.photographer}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={introFinished ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl leading-[1.05] font-light tracking-[-0.01em] text-[#F4F0E8] sm:text-6xl md:text-7xl lg:text-[5.25rem]"
            >
              Life happens in moments.{' '}
              <span className="font-editorial italic font-normal text-[#B49A73]">
                I make them last forever.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={introFinished ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-sm leading-relaxed font-light text-[#F4F0E8]/82 sm:text-base"
            >
              Photography, creativity and visual storytelling.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={introFinished ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.75, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-5 sm:gap-7"
            >
              <a
                href="#collection"
                className="group inline-flex items-center gap-3 border border-[#F4F0E8]/35 bg-[#101010]/60 px-6 py-3.5 text-[11px] font-medium tracking-[0.24em] uppercase text-[#F4F0E8] backdrop-blur-sm transition-colors duration-300 hover:border-[#B49A73] hover:text-[#B49A73] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B49A73]"
              >
                <span>EXPLORE MY WORK</span>
                <ArrowDownRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  strokeWidth={1.6}
                />
              </a>

              <button
                type="button"
                onClick={onOpenBooking}
                className="group inline-flex cursor-pointer items-center gap-3 border border-[#B49A73] bg-[#B49A73] px-6 py-3.5 text-[11px] font-medium tracking-[0.24em] uppercase text-[#101010] transition-colors duration-300 hover:bg-transparent hover:text-[#F4F0E8] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B49A73]"
              >
                <span>LET&rsquo;S WORK TOGETHER</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.6}
                />
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={introFinished ? { opacity: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.45 }}
            className="hidden lg:flex lg:col-span-4 flex-col items-end text-right"
          >
            <p className="font-editorial italic text-base text-[#A5A19A]">
              &ldquo;{SITE_CONFIG.tagline}&rdquo;
            </p>
            <span className="mt-4 text-[10px] tracking-[0.28em] uppercase text-[#A5A19A]/60">
              SCROLL TO EXPLORE ↓
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
