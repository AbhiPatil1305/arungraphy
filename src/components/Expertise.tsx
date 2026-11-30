import { useState } from 'react';
import { motion } from 'framer-motion';
import { Aperture } from 'lucide-react';
import { EXPERTISE_SKILLS, type ExpertiseItem } from '../data/gallery';
import { ViewfinderBrackets } from './ViewfinderBrackets';

function renderSchematicPreview(mode: ExpertiseItem['overlayMode']) {
  if (mode === 'geometry') {
    return (
      <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border border-[#F4F0E8]/10 bg-[#101010]">
        {/* Architectural / Product Golden Geometry SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 320 200"
          className="h-full w-full opacity-75"
        >
          <line x1="106" y1="0" x2="106" y2="200" stroke="#F4F0E8" strokeOpacity="0.1" />
          <line x1="213" y1="0" x2="213" y2="200" stroke="#F4F0E8" strokeOpacity="0.1" />
          <line x1="0" y1="66" x2="320" y2="66" stroke="#F4F0E8" strokeOpacity="0.1" />
          <line x1="0" y1="133" x2="320" y2="133" stroke="#F4F0E8" strokeOpacity="0.1" />
          <rect
            x="48"
            y="30"
            width="224"
            height="140"
            fill="none"
            stroke="#B49A73"
            strokeOpacity="0.5"
            strokeWidth="1"
          />
          <line
            x1="48"
            y1="170"
            x2="272"
            y2="30"
            stroke="#B49A73"
            strokeOpacity="0.28"
            strokeDasharray="3 4"
          />
          <circle
            cx="160"
            cy="100"
            r="34"
            fill="none"
            stroke="#F4F0E8"
            strokeOpacity="0.28"
          />
          <circle cx="160" cy="100" r="3" fill="#B49A73" />
        </svg>
        <span className="absolute bottom-3 left-4 font-mono text-[9px] tracking-[0.26em] uppercase text-[#A5A19A]/70">
          PERSPECTIVE · ALIGNMENT · DETAIL
        </span>
      </div>
    );
  }
  return null;
}

export function Expertise() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeSkill = EXPERTISE_SKILLS[selectedIndex];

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
              <span>Photography Expertise</span>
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
            Select any capability below to explore how technical command, studio
            lighting, and editorial framing come together on set.
          </p>
        </div>

        {/* Interactive Craft Index + Aligned Viewfinder Preview */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Interactive Skills Index */}
          <div className="lg:col-span-7">
            <div className="grid h-full grid-cols-1 gap-px border border-[#F4F0E8]/10 bg-[#F4F0E8]/10 sm:grid-cols-2">
              {EXPERTISE_SKILLS.map((skill, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={skill.code}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    aria-pressed={isSelected}
                    className={`relative flex cursor-pointer items-center justify-between px-6 py-5 text-left transition-colors duration-250 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B49A73] ${
                      isSelected
                        ? 'bg-[#1b1a18] text-[#F4F0E8]'
                        : 'bg-[#101010] text-[#A5A19A] hover:bg-[#151515] hover:text-[#F4F0E8]'
                    }`}
                  >
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-[2px] bg-[#B49A73]"
                      />
                    )}

                    <div className="flex items-baseline gap-3.5">
                      <span
                        className={`font-mono text-[10px] tracking-[0.2em] ${
                          isSelected ? 'text-[#B49A73]' : 'text-[#A5A19A]/55'
                        }`}
                      >
                        {skill.code}
                      </span>
                      <span className="font-display text-xl sm:text-[1.4rem] font-light">
                        {skill.name}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full transition-colors ${
                        isSelected ? 'bg-[#B49A73]' : 'bg-transparent'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Viewfinder Detail Panel */}
          <motion.div
            key={activeSkill.code}
            initial={{ opacity: 0.75, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative flex flex-col justify-between border border-[#F4F0E8]/12 bg-[#191919] p-7 sm:p-9 lg:col-span-5"
          >
            <ViewfinderBrackets size="md" tone="accent" className="m-3" />

            <div>
              <div className="flex items-center justify-between text-[10px] tracking-[0.26em] uppercase text-[#B49A73]">
                <span className="font-mono">
                  {activeSkill.code} / {activeSkill.focus}
                </span>
                <Aperture className="h-4 w-4 text-[#B49A73]/80" strokeWidth={1.4} />
              </div>

              <h3 className="mt-5 font-display text-3xl font-light text-[#F4F0E8] sm:text-4xl">
                {activeSkill.name}
              </h3>

              <p className="mt-3 text-sm leading-relaxed font-light text-[#A5A19A]">
                {activeSkill.detail}
              </p>
            </div>

            {/* Matched Authentic Visual or Precision Viewfinder Schematic */}
            <div className="mt-7">
              {activeSkill.visual ? (
                <div className="relative overflow-hidden bg-[#101010]">
                  <img
                    src={activeSkill.visual}
                    alt={activeSkill.visualAlt || activeSkill.name}
                    loading="lazy"
                    className={`aspect-[16/10] w-full object-cover ${
                      activeSkill.visualPosition || 'object-top'
                    } brightness-[0.9] transition-transform duration-700`}
                  />

                  {/* Subtle Rule-of-Thirds overlay for Composition / Framing */}
                  {activeSkill.overlayMode === 'thirds' && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                    >
                      <span className="absolute inset-y-0 left-1/3 w-[1px] bg-[#F4F0E8]/22" />
                      <span className="absolute inset-y-0 left-2/3 w-[1px] bg-[#F4F0E8]/22" />
                      <span className="absolute inset-x-0 top-1/3 h-[1px] bg-[#F4F0E8]/22" />
                      <span className="absolute inset-x-0 top-2/3 h-[1px] bg-[#F4F0E8]/22" />
                    </div>
                  )}

                  {activeSkill.overlayMode === 'lighting' && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#101010]/40 via-transparent to-[#B49A73]/12"
                    />
                  )}
                </div>
              ) : (
                renderSchematicPreview(activeSkill.overlayMode)
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
