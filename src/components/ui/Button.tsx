'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import Link from 'next/link';

type ButtonProps = {
  children: ReactNode;
  to?: string;
  href?: string;
  variant?: 'primary' | 'ghost';
  className?: string;
};

const base =
  'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3.5 text-sm font-bold tracking-wide transition-colors duration-300';

const variants = {
  primary: 'bg-gold-500 text-navy-950 hover:text-navy-950',
  ghost:
    'border border-white/15 bg-white/[0.04] text-navy-50 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] hover:border-gold-500/60 hover:bg-white/[0.08]',
};

function Inner({ children, variant = 'primary' }: { children: ReactNode; variant?: 'primary' | 'ghost' }) {
  return (
    <>
      {variant === 'primary' && (
        <motion.span
          className="absolute inset-0 bg-gradient-to-r from-gold-300 via-gold-500 to-gold-400"
          initial={{ x: '-100%' }}
          whileHover={{ x: '0%' }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        />
      )}
      {variant === 'ghost' && (
        <span className="absolute inset-0 -z-10 bg-gold-500/0 transition-colors duration-300 group-hover:bg-gold-500/10" />
      )}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </>
  );
}

export function Button({ children, to, href, variant = 'primary', className = '' }: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`;

  const motionProps = {
    whileHover: { scale: 1.03, y: -2 },
    whileTap: { scale: 0.97 },
    transition: { type: 'spring' as const, stiffness: 400, damping: 20 },
  };

  if (to) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <Link href={to} className={classes}>
          <Inner variant={variant}>{children}</Inner>
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={classes}
        {...motionProps}
      >
        <Inner variant={variant}>{children}</Inner>
      </motion.a>
    );
  }

  return (
    <motion.button className={classes} {...motionProps}>
      <Inner variant={variant}>{children}</Inner>
    </motion.button>
  );
}
