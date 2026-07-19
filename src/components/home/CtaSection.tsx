'use client';

import { motion } from 'framer-motion';
import { profile } from '../../data/resume';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { ArrowRightIcon, MailIcon } from '../ui/icons';

export function CtaSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.5rem] border border-navy-700/60 bg-gradient-to-br from-navy-900 via-navy-900 to-navy-950 px-8 py-20 text-center sm:px-16">
          {/* Slowly rotating conic shimmer that traces the border */}
          <motion.div
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              background:
                'conic-gradient(from 0deg, transparent 0%, rgba(201,167,54,0.9) 8%, transparent 20%, transparent 100%)',
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          />
          <div className="pointer-events-none absolute inset-[2px] rounded-[2.5rem] bg-gradient-to-br from-navy-900 via-navy-900 to-navy-950" />

          {/* Two breathing glows — kept light: opacity/position only, no per-frame blur re-rasterization from scale changes. */}
          <motion.div
            className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-gold-500/35 blur-[70px]"
            animate={{
              opacity: [0.55, 0.9, 0.55],
              x: ['0%', '5%', '0%'],
              y: ['0%', '-3%', '0%'],
            }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="pointer-events-none absolute -bottom-28 -left-16 h-64 w-64 rounded-full bg-gold-400/25 blur-[80px]"
            animate={{
              opacity: [0.35, 0.65, 0.35],
              x: ['0%', '4%', '0%'],
              y: ['0%', '3%', '0%'],
            }}
            transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          />

          <p className="relative text-xs font-bold uppercase tracking-[0.3em] text-gold-400">
            Let's build something great
          </p>
          <h2 className="relative mt-5 font-black text-3xl leading-tight text-navy-50 sm:text-5xl">
            Have a project in mind?
            <br />
            Let's bring it to life.
          </h2>
          <p className="relative mx-auto mt-5 max-w-xl text-navy-300">
            I'm currently available for freelance work and full-time opportunities. Reach out and let's talk
            about how I can help.
          </p>
          <div className="relative mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button href={`mailto:${profile.email}`}>
              <MailIcon className="h-4 w-4" />
              Email Me
            </Button>
            <Button to="/experience" variant="ghost">
              See Experience
              <ArrowRightIcon className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
