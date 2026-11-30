import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 380, mass: 0.45 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const frameEl = target?.closest('[data-cursor]') as HTMLElement | null;
      if (frameEl) {
        setLabel(frameEl.dataset.cursorLabel || 'VIEW FRAME');
      } else {
        setLabel(null);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className="pointer-events-none fixed top-0 left-0 z-[90] -translate-x-1/2 -translate-y-1/2 hidden md:block"
    >
      <motion.div
        animate={{
          width: label ? 'auto' : 10,
          height: label ? 32 : 10,
          paddingLeft: label ? 14 : 0,
          paddingRight: label ? 14 : 0,
          backgroundColor: label ? 'rgba(16, 16, 16, 0.88)' : 'rgba(180, 154, 115, 0.7)',
          borderColor: label ? 'rgba(180, 154, 115, 0.65)' : 'rgba(180, 154, 115, 0)',
        }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="flex items-center justify-center rounded-full border backdrop-blur-sm"
      >
        {label && (
          <span className="whitespace-nowrap text-[10px] font-medium tracking-[0.22em] text-[#F4F0E8]">
            {label}
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}
