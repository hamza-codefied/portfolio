'use client';

import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import type { MouseEvent } from 'react';
import type { Project } from '../../data/resume';
import { staggerItem } from './Reveal';

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);
  const background = useMotionTemplate`radial-gradient(400px circle at ${mouseX}% ${mouseY}%, rgba(201,167,54,0.15), transparent 70%)`;

  function onMouseMove(e: MouseEvent<HTMLAnchorElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width) * 100);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 100);
  }

  return (
    <motion.a
      href={project.url}
      target="_blank"
      rel="noreferrer"
      variants={staggerItem}
      onMouseMove={onMouseMove}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-navy-700/60 bg-navy-900/70 p-7 transition-colors duration-300 hover:border-gold-500/40"
    >
      <motion.div className="pointer-events-none absolute inset-0" style={{ background }} />

      <div className="relative flex items-start justify-between">
        <span className="font-mono text-xs text-navy-500">0{index + 1}</span>
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-600 text-navy-300 transition-all duration-300 group-hover:rotate-45 group-hover:border-gold-500 group-hover:text-gold-400">
          ↗
        </span>
      </div>

      <h3 className="relative mt-8 font-black text-2xl text-navy-50 transition-colors duration-300 group-hover:text-gold-400">
        {project.name}
      </h3>
      <p className="relative mt-3 flex-1 text-sm leading-relaxed text-navy-300">{project.description}</p>

      <div className="relative mt-6 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-navy-700 px-3 py-1 text-[11px] font-semibold text-navy-400"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.a>
  );
}
