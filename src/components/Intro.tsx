import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Logo } from './Logo';
import { ViewfinderBrackets } from './ViewfinderBrackets';

interface IntroProps {
  onComplete: () => void;
}

export function Intro({ onComplete }: IntroProps) {
  const [phase, setPhase] = useState<'reveal' | 'shutter' | 'done'>('reveal');

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setPhase('done');
      onComplete();
      return;
    }

    const t1 = window.setTimeout(() => setPhase('shutter'), 900);
    const t2 = window.setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 1500);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onComplete]);

  if (phase === 'done') return null;

  return (
    <AnimatePresence>
      <motion.div
        role="presentation"
        onClick={() => {
          setPhase('done');
          onComplete();
        }}
        initial={{ opacity: 1 }}
        animate={phase === 'shutter' ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-[100] flex cursor-pointer items-center justify-center bg-[#101010] px-6"
      >
        {/* Subtle shutter curtain blades */}
        <motion.div
          initial={{ scaleY: 0 }}
          animate={phase === 'shutter' ? { scaleY: 1 } : { scaleY: 0 }}
          transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
          style={{ transformOrigin: 'top' }}
          className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-[#0a0a0a]"
        />
        <motion.div
          initial={{ scaleY: 0 }}
          animate={phase === 'shutter' ? { scaleY: 1 } : { scaleY: 0 }}
          transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
          style={{ transformOrigin: 'bottom' }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[#0a0a0a]"
        />

        <div className="relative flex flex-col items-center px-8 py-10">
          <ViewfinderBrackets size="md" tone="accent" />

          <motion.div
            initial={{ opacity: 0, y: 8, letterSpacing: '0.38em' }}
            animate={{ opacity: 1, y: 0, letterSpacing: '0.3em' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <Logo size="lg" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.75 }}
            transition={{ delay: 0.28, duration: 0.5 }}
            className="mt-4 text-[10px] tracking-[0.34em] uppercase text-[#A5A19A]"
          >
            Every Frame Holds a Feeling
          </motion.p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
