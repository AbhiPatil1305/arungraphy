import { motion } from 'framer-motion';
import { STUDIO_SESSIONS, type PhotoFrame } from '../data/gallery';
import { ViewfinderBrackets } from './ViewfinderBrackets';

interface GalleryProps {
  onSelectFrame: (frame: PhotoFrame, list: PhotoFrame[]) => void;
}

export function Gallery({ onSelectFrame }: GalleryProps) {
  const [frame1, frame2, frame3, frame4] = STUDIO_SESSIONS;

  const renderFrame = (
    frame: PhotoFrame,
    aspectClass: string,
    imagePosition = 'object-top'
  ) => (
    <motion.article
      key={frame.id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <button
        type="button"
        onClick={() => onSelectFrame(frame, STUDIO_SESSIONS)}
        data-cursor="frame"
        data-cursor-label="VIEW FRAME"
        aria-label={`Open ${frame.frameNumber}: ${frame.title}`}
        className="block w-full cursor-pointer text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B49A73] focus-visible:ring-offset-4 focus-visible:ring-offset-[#101010]"
      >
        <div className="relative overflow-hidden bg-[#191919]">
          <img
            src={frame.image}
            alt={frame.alt}
            loading="lazy"
            className={`w-full object-cover ${imagePosition} transition-transform duration-700 ease-out group-hover:scale-[1.035] ${aspectClass}`}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101010]/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />

          <ViewfinderBrackets
            size="sm"
            tone="accent"
            className="m-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        </div>

        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#F4F0E8]/8 pb-3">
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#A5A19A]">
            <span className="font-mono text-[#B49A73]">{frame.frameNumber}</span>
            <span className="mx-2 text-[#F4F0E8]/30">—</span>
            <span className="font-display text-xl normal-case tracking-normal text-[#F4F0E8] transition-colors duration-300 group-hover:text-[#B49A73]">
              {frame.title}
            </span>
          </p>
          <span className="text-[10px] tracking-[0.2em] uppercase text-[#A5A19A]/70">
            {frame.category}
          </span>
        </div>
      </button>
    </motion.article>
  );

  return (
    <section
      id="collection"
      aria-labelledby="collection-heading"
      className="relative border-t border-[#F4F0E8]/8 bg-[#101010] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-8 border-b border-[#F4F0E8]/10 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 text-[10px] tracking-[0.28em] uppercase text-[#B49A73]">
              <span>01</span>
              <span className="h-[1px] w-8 bg-[#B49A73]/60" />
              <span>Featured Collection</span>
            </div>

            <h2
              id="collection-heading"
              className="mt-4 font-display text-4xl font-light tracking-[-0.01em] text-[#F4F0E8] sm:text-6xl"
            >
              THE STUDIO{' '}
              <span className="font-editorial italic text-[#B49A73]">SESSIONS.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <p className="font-editorial italic text-lg text-[#F4F0E8]/90 sm:text-xl">
              &ldquo;A study of light, style and expression.&rdquo;
            </p>
            <p className="mt-2 text-[11px] tracking-[0.18em] uppercase text-[#A5A19A]/70">
              Select any frame to open the viewer
            </p>
          </div>
        </div>

        {/* Asymmetric Editorial Masonry Spread */}
        <div className="mt-14 space-y-14 lg:mt-20 lg:space-y-20">
          {/* Row 1: Large Editorial Portrait (left) + Offset Secondary Portrait (right) */}
          <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-12 lg:gap-14">
            <div className="md:col-span-7">
              {frame1 && renderFrame(frame1, 'aspect-[4/4.4]', 'object-[50%_14%]')}
            </div>

            <div className="md:col-span-5 md:pt-20 lg:pt-28">
              {frame2 && renderFrame(frame2, 'aspect-square', 'object-[50%_15%]')}
            </div>
          </div>

          {/* Row 2: Two Full-Resolution 2:3 Vertical Studio Portraits */}
          <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-12 lg:gap-14">
            <div className="md:col-span-5">
              {frame3 && renderFrame(frame3, 'aspect-[2/3]', 'object-top')}
            </div>

            <div className="md:col-span-6 md:col-start-7 md:pt-14 lg:pt-20">
              {frame4 && renderFrame(frame4, 'aspect-[2/3]', 'object-top')}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
