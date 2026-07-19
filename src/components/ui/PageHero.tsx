'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="relative px-6 pt-40 pb-20">
      <div className="mx-auto max-w-4xl text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.3em] text-gold-400"
        >
          <span className="h-px w-8 bg-gold-500" />
          {eyebrow}
          <span className="h-px w-8 bg-gold-500" />
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 font-black leading-[1.05] tracking-tight text-navy-50"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 4.25rem)' }}
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-navy-300"
          >
            {description}
          </motion.p>
        )}
      </div>
    </section>
  );
}
