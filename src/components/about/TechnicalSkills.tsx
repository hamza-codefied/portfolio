'use client';

import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import type { MouseEvent } from 'react';
import { skillGroups } from '../../data/resume';
import { staggerContainer, staggerItem } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

function SkillCategoryCard({ group, index }: { group: (typeof skillGroups)[number]; index: number }) {
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);
  const glow = useMotionTemplate`radial-gradient(280px circle at ${mouseX}% ${mouseY}%, rgba(201,167,54,0.16), transparent 70%)`;

  function onMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width) * 100);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 100);
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -28 : 28 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={onMouseMove}
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-3xl border border-navy-700/60 bg-navy-900/40 p-6 transition-colors duration-300 hover:border-gold-500/40"
    >
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: glow }} />

      <div className="relative flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-gold-500/25 bg-navy-950 text-lg font-bold text-gold-400 transition-transform duration-300 group-hover:scale-110 group-hover:border-gold-500/60">
          {group.icon}
        </span>
        <div>
          <p className="font-bold text-navy-50">{group.label}</p>
          <p className="text-xs font-semibold uppercase tracking-wider text-navy-500">
            {group.skills.length} tools
          </p>
        </div>
      </div>

      <motion.div
        className="relative mt-4 h-px origin-left bg-gradient-to-r from-gold-500/60 via-gold-500/20 to-transparent"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        className="relative mt-5 flex flex-wrap gap-2.5"
      >
        {group.skills.map((skill) => (
          <motion.span
            key={skill}
            variants={staggerItem}
            whileHover={{ y: -3, scale: 1.06, borderColor: 'rgba(201,167,54,0.6)' }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="cursor-default rounded-full border border-navy-700 bg-navy-950/50 px-3.5 py-1.5 text-xs font-semibold text-navy-200 transition-colors duration-200 hover:text-gold-300"
          >
            {skill}
          </motion.span>
        ))}
      </motion.div>
    </motion.div>
  );
}

export function TechnicalSkills() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeading
        eyebrow="Toolkit"
        title="Technical skills"
        description="The languages, frameworks, and tools I use to design and build full-stack, production-grade applications."
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {skillGroups.map((group, gi) => (
          <SkillCategoryCard key={group.label} group={group} index={gi} />
        ))}
      </div>
    </section>
  );
}
