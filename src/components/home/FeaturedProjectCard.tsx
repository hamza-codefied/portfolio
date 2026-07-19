'use client';

import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import type { MouseEvent } from 'react';
import type { Project } from '../../data/resume';
import { staggerItem } from '../ui/Reveal';

export function FeaturedProjectCard({
  project,
  index,
  image,
}: {
  project: Project;
  index: number;
  image: string;
}) {
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);
  const glow = useMotionTemplate`radial-gradient(420px circle at ${mouseX}% ${mouseY}%, rgba(201,167,54,0.22), transparent 70%)`;
  const glare = useMotionTemplate`radial-gradient(260px circle at ${mouseX}% ${mouseY}%, rgba(255,255,255,0.18), transparent 60%)`;

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  // Underdamped so the box overshoots slightly and settles with a tiny
  // "shiver" instead of gliding straight to rest — matches SkillCard.
  const shiver = { stiffness: 300, damping: 11, mass: 0.7 };
  const springRotateX = useSpring(rotateX, shiver);
  const springRotateY = useSpring(rotateY, shiver);
  const springScale = useSpring(1, { stiffness: 280, damping: 16, mass: 0.6 });
  const imageScale = useSpring(1, { stiffness: 180, damping: 20, mass: 0.8 });

  function onMouseMove(e: MouseEvent<HTMLAnchorElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px * 100);
    mouseY.set(py * 100);

    const tilt = 9;
    rotateY.set((px - 0.5) * tilt * 2);
    rotateX.set(-(py - 0.5) * tilt * 2);
  }

  function onMouseEnter() {
    springScale.set(1.03);
    imageScale.set(1.12);
  }

  function onMouseLeave() {
    rotateX.set(0);
    rotateY.set(0);
    springScale.set(1);
    imageScale.set(1);
    mouseX.set(50);
    mouseY.set(50);
  }

  return (
    <motion.div variants={staggerItem} className="group flex h-full flex-col">
      <a
        href={project.url}
        target="_blank"
        rel="noreferrer"
        onMouseMove={onMouseMove}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        className="relative block"
        style={{ perspective: 1200 }}
      >
        <motion.div
          whileHover={{ y: -8 }}
          transition={{ type: 'spring', stiffness: 300, damping: 22 }}
          style={{
            rotateX: springRotateX,
            rotateY: springRotateY,
            scale: springScale,
            transformStyle: 'preserve-3d',
          }}
          className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-navy-700/60 bg-navy-950 transition-colors duration-300 group-hover:border-gold-500/50"
        >
          <motion.div className="absolute inset-0" style={{ scale: imageScale }}>
            <img
              src={image}
              alt={`${project.name} preview`}
              className="h-full w-full object-cover object-top"
            />
          </motion.div>

          <motion.div className="pointer-events-none absolute inset-0" style={{ background: glow }} />
          <motion.div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: glare, mixBlendMode: 'overlay' }}
          />

          <div className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-[transform,opacity] duration-700 ease-out group-hover:translate-x-[420%] group-hover:opacity-100" />
        </motion.div>
      </a>

      <div className="flex flex-1 flex-col">
        <div className="mt-5 flex items-start justify-between">
          <span className="font-mono text-xs text-navy-500">0{index + 1}</span>
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`Visit ${project.name}`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-navy-600 text-navy-300 transition-all duration-300 group-hover:rotate-45 group-hover:border-gold-500 group-hover:text-gold-400"
          >
            ↗
          </a>
        </div>

        <h3 className="mt-3 font-black text-xl text-navy-50 transition-colors duration-300 group-hover:text-gold-400">
          <a href={project.url} target="_blank" rel="noreferrer">
            {project.name}
          </a>
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-300">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-navy-700 px-3 py-1 text-[11px] font-semibold text-navy-400"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
