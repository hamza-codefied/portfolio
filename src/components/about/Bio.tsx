'use client';

import { motion } from 'framer-motion';
import { profile } from '../../data/resume';
import { Button } from '../ui/Button';
import { Reveal, staggerItem, StaggerGroup } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

const hamzaImg = '/hamza1.png';

const values = [
  {
    title: 'End-to-end ownership',
    text: 'I take features from database schema and API design through to a polished, responsive UI — comfortable owning the full stack.',
  },
  {
    title: 'Performance-minded',
    text: 'From efficient database queries to optimized React renders, I build with load time, scalability, and Core Web Vitals in mind.',
  },
  {
    title: 'Clean, scalable code',
    text: 'I write maintainable APIs and reusable, type-safe components alike, so codebases stay easy to extend as products grow.',
  },
];

export function Bio() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <Reveal>
          <div className="relative mx-auto w-full max-w-sm lg:sticky lg:top-32">
            <div className="animate-float absolute -inset-4 rounded-[2.5rem] border border-gold-500/20" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] border border-navy-700/60 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.7)]">
              <img src={hamzaImg} alt={profile.name} className="h-full w-full object-cover object-top" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-center">
                <p className="font-black text-2xl text-navy-50">{profile.name}</p>
                <p className="text-sm font-semibold text-gold-400">{profile.role}</p>
              </div>
            </div>
          </div>
        </Reveal>

        <div>
          <SectionHeading eyebrow="Bio" title="A little about my journey" />
          <Reveal delay={0.1}>
            <p className="mt-6 text-base leading-relaxed text-navy-300">{profile.summary}</p>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-4 text-base leading-relaxed text-navy-300">
              What started as a front-end specialization has grown into full ownership of the stack — from
              building accessible, motion-rich interfaces in React to designing APIs, data models, and
              services in Node.js and Express. At Codefied, I work across both client service projects and
              in-house products, equally comfortable polishing a UI or architecting the backend behind it.
            </p>
          </Reveal>

          <Reveal delay={0.22}>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href={`mailto:${profile.email}`}>Get In Touch</Button>
              <Button to="/experience" variant="ghost">
                My Experience
              </Button>
            </div>
          </Reveal>

          <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-3">
            {values.map((v) => (
              <motion.div
                key={v.title}
                variants={staggerItem}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="rounded-2xl border border-navy-700/60 bg-navy-900/40 p-5"
              >
                <p className="font-bold text-navy-50">{v.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-navy-400">{v.text}</p>
              </motion.div>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
