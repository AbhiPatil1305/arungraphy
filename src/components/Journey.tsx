import { motion } from 'framer-motion';
import { JOURNEY_DATA } from '../data/gallery';
import { ViewfinderBrackets } from './ViewfinderBrackets';

export function Journey() {
  const { certification, experience, academic } = JOURNEY_DATA;

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="relative border-t border-[#F4F0E8]/8 bg-[#191919] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Header */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 text-[10px] tracking-[0.28em] uppercase text-[#B49A73]">
              <span>04</span>
              <span className="h-[1px] w-8 bg-[#B49A73]/60" />
              <span>Training &amp; Studio Foundation</span>
            </div>

            <h2
              id="journey-heading"
              className="mt-4 font-display text-4xl leading-[1.1] font-light text-[#F4F0E8] sm:text-5xl lg:text-6xl"
            >
              Beyond the Frame —{' '}
              <span className="font-editorial italic text-[#B49A73]">
                The Journey.
              </span>
            </h2>

            <p className="mt-5 max-w-md text-sm leading-relaxed font-light text-[#A5A19A]">
              Formal photography training combined with hands-on studio practice—building
              a grounded command of lighting, equipment, and live shoot execution.
            </p>
          </div>

          {/* Right Editorial Timeline */}
          <div className="lg:col-span-7">
            <div className="relative border-l border-[#F4F0E8]/12 pl-7 sm:pl-10 space-y-12">
              {/* 01 — Photography Certification */}
              <motion.article
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-[33px] sm:-left-[45px] h-2.5 w-2.5 rounded-full border border-[#B49A73] bg-[#191919]"
                />
                <span className="text-[10px] tracking-[0.26em] uppercase text-[#B49A73]">
                  {certification.label}
                </span>

                <div className="mt-3 flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="font-display text-3xl font-light text-[#F4F0E8] sm:text-4xl">
                    {certification.title}
                  </h3>
                  <span className="font-editorial italic text-base text-[#B49A73]">
                    {certification.institution}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed font-light text-[#A5A19A]">
                  {certification.summary}
                </p>
              </motion.article>

              {/* 02 — Professional Experience */}
              <motion.article
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative border-t border-[#F4F0E8]/10 pt-10"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-11.5 -left-[33px] sm:-left-[45px] h-2.5 w-2.5 rounded-full border border-[#B49A73] bg-[#B49A73]"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] tracking-[0.26em] uppercase text-[#B49A73]">
                    {experience.label}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#A5A19A]">
                    {experience.duration}
                  </span>
                </div>

                <div className="mt-3 flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="font-display text-3xl font-light text-[#F4F0E8] sm:text-4xl">
                    {experience.title}
                  </h3>
                  <span className="font-editorial italic text-base text-[#B49A73]">
                    {experience.institution}
                  </span>
                </div>

                <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {experience.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 border border-[#F4F0E8]/8 bg-[#101010]/55 px-4 py-3 text-xs leading-relaxed text-[#F4F0E8]/88 sm:text-sm"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#B49A73]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>

              {/* 03 — Concise Secondary Academic Background */}
              <motion.article
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="relative border-t border-[#F4F0E8]/10 pt-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-9.5 -left-[32px] sm:-left-[44px] h-2 w-2 rounded-full bg-[#A5A19A]/50"
                />
                <div className="relative flex flex-col justify-between gap-2 bg-[#101010]/45 px-5 py-4 sm:flex-row sm:items-center">
                  <ViewfinderBrackets size="sm" tone="muted" />
                  <div>
                    <span className="block text-[9px] tracking-[0.26em] uppercase text-[#A5A19A]/75">
                      {academic.label}
                    </span>
                    <p className="mt-1 font-display text-xl text-[#F4F0E8]/90">
                      {academic.degree}
                    </p>
                  </div>
                  <span className="text-xs text-[#A5A19A]">
                    {academic.institution}
                  </span>
                </div>
              </motion.article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
