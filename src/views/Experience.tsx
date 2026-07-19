'use client';

import { motion, useInView, useScroll, useSpring } from 'framer-motion';
import { useRef } from 'react';
import { experience } from '../data/resume';
import { PageHero } from '../components/ui/PageHero';
import { SectionHeading } from '../components/ui/SectionHeading';

const EASE = [0.22, 1, 0.36, 1] as const;

function TimelineItem({ job, index }: { job: (typeof experience)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  // Treated as "active" only while it sits in the thin center band of the
  // viewport — the effect tracks where the user is actually looking as they
  // scroll, not just a one-time reveal.
  const isActive = useInView(ref, { margin: '-45% 0px -45% 0px' });
  const fromLeft = index % 2 === 0;

  return (
    <div ref={ref} className="relative pl-8 sm:pl-12">
      <motion.span
        animate={{ scale: isActive ? 1.2 : 1 }}
        transition={{ duration: 0.4, ease: EASE }}
        className={`absolute left-0 top-1.5 z-10 flex h-4 w-4 items-center justify-center rounded-full border-2 bg-navy-950 transition-colors duration-300 sm:h-6 sm:w-6 ${
          isActive ? 'border-gold-500' : 'border-navy-600'
        }`}
      >
        <motion.span
          animate={{ scale: isActive ? 1 : 0 }}
          transition={{ duration: 0.3, ease: EASE }}
          className="h-2 w-2 rounded-full bg-gold-500"
        />
      </motion.span>

      {isActive && (
        <motion.span
          key={`ripple-${index}`}
          initial={{ scale: 1, opacity: 0.6 }}
          animate={{ scale: 2.6, opacity: 0 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
          className="pointer-events-none absolute left-0 top-1.5 h-4 w-4 rounded-full border border-gold-500 sm:h-6 sm:w-6"
        />
      )}

      <motion.div
        initial={{ opacity: 0, x: fromLeft ? -32 : 32 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.65, ease: EASE }}
      >
        <motion.div
          animate={{ scale: isActive ? 1.02 : 0.97, opacity: isActive ? 1 : 0.55 }}
          transition={{ duration: 0.4, ease: EASE }}
          className={`rounded-2xl border p-7 transition-colors duration-300 ${
            isActive
              ? 'border-gold-500/50 bg-navy-900/60 shadow-[0_20px_60px_-20px_rgba(201,167,54,0.35)]'
              : 'border-navy-700/60 bg-navy-900/30'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-black text-xl text-navy-50 sm:text-2xl">{job.role}</h3>
            <span className="inline-flex items-center rounded-full border border-gold-500/30 px-3.5 py-1 text-xs font-bold text-gold-400">
              {job.start} — {job.end}
            </span>
          </div>
          <p className="mt-1.5 font-semibold text-navy-300">
            {job.company} <span className="text-navy-500">· {job.location}</span>
          </p>
          <p className="mt-4 text-sm leading-relaxed text-navy-400">{job.description}</p>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.75', 'end 0.25'],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 300, damping: 40, restDelta: 0.001 });

  return (
    <>
      <PageHero
        eyebrow="Career Path"
        title={
          <>
            Where I've <span className="text-gradient-gold">worked.</span>
          </>
        }
        description="A timeline of the teams I've worked with along the way."
      />

      <section className="mx-auto max-w-4xl px-6 py-20">
        <SectionHeading eyebrow="Work Experience" title="Professional journey" align="left" />

        <div ref={containerRef} className="relative mt-14">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-navy-700/50 sm:left-[11px]" />
          <motion.div
            style={{ scaleY: lineScale, originY: 0 }}
            className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-gold-500 via-gold-400 to-gold-200 sm:left-[11px]"
          />
          <div className="space-y-14">
            {experience.map((job, i) => (
              <TimelineItem key={job.role + job.start} job={job} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
