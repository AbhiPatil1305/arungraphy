import { motion } from 'framer-motion';
import { Globe, MapPin } from 'lucide-react';
import { PHOTOGRAPHER_PORTRAIT, SITE_CONFIG } from '../data/gallery';
import { ViewfinderBrackets } from './ViewfinderBrackets';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-[#F4F0E8]/8 bg-[#101010] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Arunadesh Actual Canon Camera Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative bg-[#191919] p-3 sm:p-4">
              <ViewfinderBrackets size="md" tone="accent" />
              <div className="overflow-hidden">
                <img
                  src={PHOTOGRAPHER_PORTRAIT}
                  alt="Arunadesh V.C. holding his Canon camera"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-1 text-[10px] tracking-[0.24em] uppercase text-[#A5A19A]">
                <span>{SITE_CONFIG.photographer}</span>
                <span className="font-mono text-[#B49A73]">{SITE_CONFIG.instagramHandle}</span>
              </div>
            </div>
          </motion.div>

          {/* Editorial Bio */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 lg:pl-4"
          >
            <div className="flex items-center gap-3 text-[10px] tracking-[0.28em] uppercase text-[#B49A73]">
              <span>03</span>
              <span className="h-[1px] w-8 bg-[#B49A73]/60" />
              <span>About Arunadesh</span>
            </div>

            <h2
              id="about-heading"
              className="mt-5 font-display text-4xl leading-[1.1] font-light text-[#F4F0E8] sm:text-5xl lg:text-6xl"
            >
              Behind{' '}
              <span className="font-editorial italic text-[#B49A73]">the Lens.</span>
            </h2>

            <div className="mt-7 space-y-4 text-sm leading-relaxed font-light text-[#F4F0E8]/88 sm:text-base">
              <p>
                Meet <span className="font-medium text-[#F4F0E8]">Arunadesh V.C.</span>,
                the creative mind behind{' '}
                <span className="tracking-wider text-[#F4F0E8]">ARUNGRAPHY</span>.
              </p>
              <p>
                With professional photography training from Indian Photo Academy and
                practical experience as an Assistant Photographer, Arunadesh brings an
                understanding of studio environments, lighting, composition and visual
                storytelling.
              </p>
              <p className="text-[#A5A19A]">
                His interests span fashion, portraits, commercial projects and event
                photography.
              </p>
              <p className="text-[#A5A19A]">
                Driven by creativity and attention to detail, he approaches every
                assignment as an opportunity to create meaningful visual experiences.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-[#F4F0E8]/10 pt-6 text-xs text-[#A5A19A]">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                <span className="inline-flex items-center gap-2 tracking-[0.14em] uppercase">
                  <MapPin className="h-3.5 w-3.5 text-[#B49A73]" strokeWidth={1.5} />
                  Bangalore · Bidar
                </span>
                <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.14em] uppercase text-[#A5A19A]/85">
                  <Globe className="h-3.5 w-3.5 text-[#B49A73]" strokeWidth={1.5} />
                  {SITE_CONFIG.languages.join(' · ')}
                </span>
              </div>

              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-[#B49A73]/50 pb-0.5 text-[11px] tracking-[0.2em] uppercase text-[#B49A73] transition-colors hover:text-[#F4F0E8]"
              >
                {SITE_CONFIG.instagramHandle}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
