'use client';

import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import type { MouseEvent } from 'react';
import { skillGroups } from '../../data/resume';
import { SectionHeading } from '../ui/SectionHeading';
import { staggerContainer, staggerItem } from '../ui/Reveal';

function SkillCard({ group }: { group: (typeof skillGroups)[number] }) {
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);
  const background = useMotionTemplate`radial-gradient(360px circle at ${mouseX}% ${mouseY}%, rgba(201,167,54,0.14), transparent 70%)`;
  const glare = useMotionTemplate`radial-gradient(240px circle at ${mouseX}% ${mouseY}%, rgba(255,255,255,0.16), transparent 60%)`;

  // Raw tilt targets driven directly by cursor position.
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  // Deliberately underdamped so the card overshoots slightly and settles
  // with a tiny "shiver" instead of gliding straight to rest.
  const shiver = { stiffness: 320, damping: 10, mass: 0.7 };
  const springRotateX = useSpring(rotateX, shiver);
  const springRotateY = useSpring(rotateY, shiver);
  const springScale = useSpring(1, { stiffness: 300, damping: 14, mass: 0.6 });

  function onMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px * 100);
    mouseY.set(py * 100);

    const tilt = 14;
    rotateY.set((px - 0.5) * tilt * 2);
    rotateX.set(-(py - 0.5) * tilt * 2);
  }

  function onMouseEnter() {
    springScale.set(1.03);
  }

  function onMouseLeave() {
    rotateX.set(0);
    rotateY.set(0);
    springScale.set(1);
    mouseX.set(50);
    mouseY.set(50);
  }

  return (
    <motion.div
      variants={staggerItem}
      style={{ perspective: 1000 }}
      className="group h-full"
    >
      <motion.div
        onMouseMove={onMouseMove}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        whileHover={{ y: -8 }}
        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
        style={{
          rotateX: springRotateX,
          rotateY: springRotateY,
          scale: springScale,
          transformStyle: 'preserve-3d',
        }}
        className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-navy-700/60 bg-navy-900/70 p-7 transition-colors duration-300 hover:border-gold-500/40"
      >
        <motion.div className="pointer-events-none absolute inset-0" style={{ background }} />
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: glare, mixBlendMode: 'overlay' }}
        />

        <div className="relative" style={{ transform: 'translateZ(40px)' }}>
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold-500/25 bg-navy-950 text-xl font-bold text-gold-400 transition-transform duration-300 group-hover:scale-110 group-hover:border-gold-500/60">
            {group.icon}
          </span>
        </div>

        <h3
          className="relative mt-6 font-black text-xl text-navy-50"
          style={{ transform: 'translateZ(28px)' }}
        >
          {group.label}
        </h3>

        <div
          className="relative mt-auto flex flex-wrap gap-2 pt-5"
          style={{ transform: 'translateZ(16px)' }}
        >
          {group.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-navy-700 bg-navy-950/50 px-3 py-1.5 text-xs font-semibold text-navy-200 transition-all duration-300 group-hover:border-navy-600 hover:!border-gold-500/60 hover:!text-gold-300"
            >
              {skill}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function SkillsShowcase() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeading
        eyebrow="Toolkit"
        title="Skills that ship products."
        description="A well-rounded stack spanning modern frontend engineering, backend fundamentals, and the tooling that keeps teams moving fast."
        align="center"
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {skillGroups.map((group) => (
          <SkillCard key={group.label} group={group} />
        ))}
      </motion.div>
    </section>
  );
}
