'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Logo } from './Logo';

const FIRST_LOAD_MS = 2600;
const ROUTE_LOAD_MS = 1500;
const EASE = [0.22, 1, 0.36, 1] as const;

// `scrollbar-gutter: stable` on <html> (see index.css) already reserves the
// scrollbar's space permanently in supporting browsers, so no compensation
// is needed there — only pad manually as a fallback for browsers that don't
// support it yet (older Safari), otherwise we'd double-compensate.
const supportsScrollbarGutter =
  typeof CSS !== 'undefined' && !!CSS.supports?.('scrollbar-gutter', 'stable');

function lockScroll() {
  if (!supportsScrollbarGutter) {
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`;
  }
  document.body.style.overflow = 'hidden';
}

function unlockScroll() {
  document.body.style.overflow = '';
  document.body.style.paddingRight = '';
}

function LoaderOverlay({ duration }: { duration: number }) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-navy-950"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <motion.div
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-gold-500/15 blur-[120px]"
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative flex flex-col items-center gap-6">
        <motion.div
          className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl sm:h-24 sm:w-24"
          initial={{ opacity: 0, y: 14, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <motion.span
            className="pointer-events-none absolute inset-0 rounded-2xl shadow-[0_0_30px_-4px_rgba(201,167,54,0.6)]"
            animate={{ opacity: [0.4, 0.9, 0.4] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <Logo className="h-full w-full" />
        </motion.div>

        <div className="relative h-[2px] w-40 overflow-hidden rounded-full bg-navy-700/60">
          <motion.div
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-gold-600 via-gold-400 to-gold-200"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: duration / 1000 - 0.3, ease: EASE }}
          />
        </div>

        <motion.p
          className="text-xs font-semibold uppercase tracking-[0.35em] text-navy-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Loading
        </motion.p>
      </div>
    </motion.div>
  );
}

export function PageLoader() {
  const pathname = usePathname();
  const isFirstRef = useRef(true);
  const [loading, setLoading] = useState(true);
  const [duration, setDuration] = useState(FIRST_LOAD_MS);

  useEffect(() => {
    lockScroll();
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

    const dur = isFirstRef.current ? FIRST_LOAD_MS : ROUTE_LOAD_MS;
    setDuration(dur);
    setLoading(true);

    const hideTimer = setTimeout(() => setLoading(false), dur);

    // Safety net: the exit animation's onExitComplete normally restores
    // scrolling, but requestAnimationFrame (and thus the exit animation) is
    // paused while a tab is backgrounded. Guarantee scroll is never left
    // locked by also unlocking on a timer just after the fade should finish.
    const unlockTimer = setTimeout(() => {
      unlockScroll();
      isFirstRef.current = false;
    }, dur + 1200);

    return () => {
      clearTimeout(hideTimer);
      clearTimeout(unlockTimer);
    };
  }, [pathname]);

  return (
    <AnimatePresence
      onExitComplete={() => {
        unlockScroll();
        isFirstRef.current = false;
      }}
    >
      {loading && <LoaderOverlay key="loader" duration={duration} />}
    </AnimatePresence>
  );
}
