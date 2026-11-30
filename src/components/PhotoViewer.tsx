import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { PhotoFrame } from '../data/gallery';
import { ViewfinderBrackets } from './ViewfinderBrackets';

interface PhotoViewerProps {
  frame: PhotoFrame | null;
  frames: PhotoFrame[];
  onClose: () => void;
  onNavigate: (frame: PhotoFrame) => void;
}

export function PhotoViewer({
  frame,
  frames,
  onClose,
  onNavigate,
}: PhotoViewerProps) {
  const currentIndex = frame ? frames.findIndex((f) => f.id === frame.id) : -1;

  const goPrev = () => {
    if (frames.length === 0 || currentIndex === -1) return;
    const prevIndex = (currentIndex - 1 + frames.length) % frames.length;
    onNavigate(frames[prevIndex]);
  };

  const goNext = () => {
    if (frames.length === 0 || currentIndex === -1) return;
    const nextIndex = (currentIndex + 1) % frames.length;
    onNavigate(frames[nextIndex]);
  };

  useEffect(() => {
    if (!frame) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  });

  return (
    <AnimatePresence>
      {frame && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${frame.frameNumber} — ${frame.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#0a0a0a]/96 backdrop-blur-md px-4 py-5 sm:px-8 sm:py-7"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-[1440px] items-center justify-between text-[11px] tracking-[0.24em] uppercase text-[#A5A19A]"
          >
            <div className="flex items-center gap-4">
              <span className="font-mono text-[#B49A73]">{frame.frameNumber}</span>
              <span className="hidden sm:inline text-[#F4F0E8]/30">/</span>
              <span className="hidden sm:inline">{frame.category}</span>
            </div>

            <div className="flex items-center gap-6">
              <span className="font-mono text-[10px]">
                {String(currentIndex + 1).padStart(2, '0')} /{' '}
                {String(frames.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close photo viewer"
                className="inline-flex cursor-pointer items-center gap-2 border border-[#F4F0E8]/15 px-3 py-1.5 text-[10px] tracking-[0.22em] text-[#F4F0E8] transition-colors hover:border-[#B49A73] hover:text-[#B49A73] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B49A73]"
              >
                <span className="hidden sm:inline">ESC</span>
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Center Image Stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative mx-auto my-4 flex w-full max-w-[1320px] flex-1 items-center justify-center overflow-hidden"
          >
            {frames.length > 1 && (
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photograph"
                className="absolute left-1 z-10 cursor-pointer border border-[#F4F0E8]/15 bg-[#101010]/70 p-2.5 text-[#F4F0E8] transition-colors hover:border-[#B49A73] hover:text-[#B49A73] sm:left-4 sm:p-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B49A73]"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.4} />
              </button>
            )}

            <motion.div
              key={frame.id}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.985 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex max-h-[68vh] max-w-[85vw] items-center justify-center p-3 sm:max-h-[72vh]"
            >
              <ViewfinderBrackets size="sm" tone="muted" />
              <img
                src={frame.image}
                alt={frame.alt}
                className="max-h-[65vh] max-w-full object-contain sm:max-h-[69vh]"
              />
            </motion.div>

            {frames.length > 1 && (
              <button
                type="button"
                onClick={goNext}
                aria-label="Next photograph"
                className="absolute right-1 z-10 cursor-pointer border border-[#F4F0E8]/15 bg-[#101010]/70 p-2.5 text-[#F4F0E8] transition-colors hover:border-[#B49A73] hover:text-[#B49A73] sm:right-4 sm:p-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B49A73]"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.4} />
              </button>
            )}
          </div>

          {/* Bottom Caption */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-2 border-t border-[#F4F0E8]/10 pt-4 sm:flex-row sm:items-end"
          >
            <div>
              <h2 className="font-display text-2xl font-normal text-[#F4F0E8] sm:text-3xl">
                {frame.title}
              </h2>
              <p className="mt-1 text-xs tracking-[0.18em] uppercase text-[#A5A19A]">
                {frame.frameNumber} — {frame.category}
              </p>
            </div>

            {frame.isDemo && (
              <span className="text-[10px] tracking-[0.22em] uppercase text-[#A5A19A]/70">
                Studio Demonstration Frame
              </span>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
