import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Grid3X3 } from 'lucide-react';
import { APPLIED_DISCIPLINES, CRAFT_PILLARS } from '../data/gallery';
import { ViewfinderBrackets } from './ViewfinderBrackets';

export function Expertise() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showGuides, setShowGuides] = useState(false);

  const active = CRAFT_PILLARS[activeIndex];

  const handleSelect = (idx: number) => {
    setActiveIndex(idx);
    setShowGuides(CRAFT_PILLARS[idx].guidesDefault);
  };

  const goPrev = () => {
    const nextIdx = (activeIndex - 1 + CRAFT_PILLARS.length) % CRAFT_PILLARS.length;
    handleSelect(nextIdx);
  };

  const goNext = () => {
    const nextIdx = (activeIndex + 1) % CRAFT_PILLARS.length;
    handleSelect(nextIdx);
  };

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="relative border-t border-[#F4F0E8]/8 bg-[#101010] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-8 border-b border-[#F4F0E8]/10 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 text-[10px] tracking-[0.28em] uppercase text-[#B49A73]">
              <span>05</span>
              <span className="h-[1px] w-8 bg-[#B49A73]/60" />
              <span>Technical &amp; Artistic Craft</span>
            </div>

            <h2
              id="expertise-heading"
              className="mt-4 font-display text-4xl font-light text-[#F4F0E8] sm:text-5xl lg:text-6xl"
            >
              The Craft{' '}
              <span className="font-editorial italic text-[#B49A73]">
                Behind Every Frame.
              </span>
            </h2>
          </div>

          <p className="text-xs leading-relaxed text-[#A5A19A] sm:text-sm lg:col-span-5">
            Explore the studio light table below—how camera control, sculpted
            lighting, framing, and tonal grading shape each photograph.
          </p>
        </div>

        {/* Light-Table Interactive Studio Desk (Non-Tabular) */}
        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Viewfinder Stage + Contact-Sheet Filmstrip */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden bg-[#191919] p-3 sm:p-4">
              <ViewfinderBrackets size="md" tone="accent" />

              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#0c0c0c]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={active.code}
                    src={active.visual}
                    alt={active.visualAlt}
                    initial={{ opacity: 0.35, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.35 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className={`h-full w-full object-cover ${active.visualPosition}`}
                  />
                </AnimatePresence>

                {/* Optional Viewfinder Composition Grid Overlay */}
                {showGuides && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                  >
                    <span className="absolute inset-y-0 left-1/3 w-[1px] bg-[#F4F0E8]/30" />
                    <span className="absolute inset-y-0 left-2/3 w-[1px] bg-[#F4F0E8]/30" />
                    <span className="absolute inset-x-0 top-1/3 h-[1px] bg-[#F4F0E8]/30" />
                    <span className="absolute inset-x-0 top-2/3 h-[1px] bg-[#F4F0E8]/30" />
                    <span className="absolute top-1/2 left-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#B49A73]/70" />
                  </div>
                )}

                {/* Subtle Stage Bar */}
                <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between">
                  <span className="border border-[#F4F0E8]/15 bg-[#101010]/75 px-3 py-1 font-mono text-[10px] tracking-[0.22em] text-[#F4F0E8] backdrop-blur-sm">
                    CRAFT {active.code} / 05
                  </span>

                  <button
                    type="button"
                    onClick={() => setShowGuides((v) => !v)}
                    aria-pressed={showGuides}
                    className={`inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1 text-[10px] tracking-[0.2em] uppercase backdrop-blur-sm transition-colors focus:outline-none ${
                      showGuides
                        ? 'border-[#B49A73] bg-[#B49A73]/90 text-[#101010]'
                        : 'border-[#F4F0E8]/20 bg-[#101010]/75 text-[#F4F0E8]/90 hover:border-[#B49A73]'
                    }`}
                  >
                    <Grid3X3 className="h-3 w-3" strokeWidth={1.6} />
                    <span>{showGuides ? 'Guides On' : 'Viewfinder Grid'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Interactive 5-Frame Filmstrip Selector */}
            <div
              role="tablist"
              aria-label="Select craft pillar"
              className="mt-5 grid grid-cols-5 gap-3"
            >
              {CRAFT_PILLARS.map((pillar, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={pillar.code}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelect(idx)}
                    className={`group relative cursor-pointer overflow-hidden border text-left transition-all duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B49A73] ${
                      isSelected
                        ? 'border-[#B49A73] opacity-100'
                        : 'border-[#F4F0E8]/12 opacity-55 hover:border-[#F4F0E8]/35 hover:opacity-90'
                    }`}
                  >
                    <img
                      src={pillar.visual}
                      alt={pillar.name}
                      loading="lazy"
                      className={`aspect-[4/3] w-full object-cover ${pillar.visualPosition}`}
                    />
                    <div className="bg-[#141414] px-2 py-1.5">
                      <span className="block font-mono text-[9px] tracking-[0.2em] text-[#B49A73]">
                        {pillar.code}
                      </span>
                      <span className="mt-0.5 hidden truncate text-[10px] tracking-[0.06em] text-[#F4F0E8] sm:block">
                        {pillar.name}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Editorial Narrative + Applied Disciplines Ribbon */}
          <div className="lg:col-span-5 lg:pl-4">
            <motion.div
              key={active.code}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center gap-3 text-[10px] tracking-[0.26em] uppercase text-[#B49A73]">
                <span className="font-mono">{active.code}</span>
                <span className="h-[1px] w-6 bg-[#B49A73]/50" />
                <span>{active.subtitle}</span>
              </div>

              <h3 className="mt-4 font-display text-4xl font-light text-[#F4F0E8] sm:text-5xl">
                {active.name}
              </h3>

              <p className="mt-5 text-sm leading-relaxed font-light text-[#A5A19A] sm:text-base">
                {active.detail}
              </p>
            </motion.div>

            {/* Filmstrip Stepper Controls */}
            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous craft frame"
                className="inline-flex cursor-pointer items-center justify-center border border-[#F4F0E8]/15 p-2.5 text-[#F4F0E8] transition-colors hover:border-[#B49A73] hover:text-[#B49A73]"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next craft frame"
                className="inline-flex cursor-pointer items-center justify-center border border-[#F4F0E8]/15 p-2.5 text-[#F4F0E8] transition-colors hover:border-[#B49A73] hover:text-[#B49A73]"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <span className="ml-2 font-mono text-[10px] tracking-[0.22em] uppercase text-[#A5A19A]">
                Click filmstrip frames to inspect craft
              </span>
            </div>

            {/* Subtle Disciplines Applied Ribbon (no duplicate table!) */}
            <div className="mt-12 border-t border-[#F4F0E8]/10 pt-7">
              <p className="text-[10px] tracking-[0.26em] uppercase text-[#A5A19A]/80">
                Applied Across Disciplines
              </p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2.5">
                {APPLIED_DISCIPLINES.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 text-xs tracking-[0.1em] text-[#F4F0E8]/85"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#B49A73]" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
