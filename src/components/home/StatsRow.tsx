'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { projects, skillGroups } from '../../data/resume';

const totalTools = skillGroups.reduce((sum, group) => sum + group.skills.length, 0);

const stats = [
  { value: '2+', label: 'Years Experience' },
  { value: `${projects.length}`, label: 'Live Projects Shipped' },
  { value: `${totalTools}+`, label: 'Tools & Technologies' },
  { value: '100%', label: 'Client Satisfaction' },
];

const ACCENT = '#c9a736';

export function StatsRow() {
  const [activeStat, setActiveStat] = useState(0);
  const itemWidth = 100 / stats.length;
  const lineWidth = itemWidth * 1.2;

  return (
    <section className="w-full px-4 pt-0 pb-16 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="relative w-full"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/15" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/15" />

        <div
          className="pointer-events-none absolute top-0 z-10 hidden h-[2px] sm:block"
          style={{
            width: `${lineWidth}%`,
            left: `${activeStat * itemWidth}%`,
            background: `linear-gradient(to right, transparent, ${ACCENT} 30%, ${ACCENT} 70%, transparent)`,
            transition: 'left 0.4s cubic-bezier(0.4,0,0.2,1)',
          }}
        />
        <div
          className="pointer-events-none absolute bottom-0 z-10 hidden h-[2px] sm:block"
          style={{
            width: `${lineWidth}%`,
            left: `${activeStat * itemWidth}%`,
            background: `linear-gradient(to right, transparent, ${ACCENT} 30%, ${ACCENT} 70%, transparent)`,
            transition: 'left 0.4s cubic-bezier(0.4,0,0.2,1)',
          }}
        />

        <div
          className="grid grid-cols-2 sm:flex sm:flex-row sm:items-center sm:justify-between"
          onMouseLeave={() => setActiveStat(0)}
        >
          {stats.map((stat, i) => {
            const isActive = activeStat === i;
            return (
              <div
                key={stat.label}
                onMouseEnter={() => setActiveStat(i)}
                className="flex flex-1 cursor-default flex-col items-center gap-1 px-4 py-8 text-center"
              >
                <span
                  className="text-3xl font-black transition-colors duration-300 sm:text-4xl"
                  style={{ color: isActive ? '#fdf9ee' : 'rgba(255,255,255,0.35)' }}
                >
                  {stat.value}
                </span>
                <span
                  className="mt-1 text-xs font-medium uppercase tracking-wider transition-colors duration-300"
                  style={{ color: isActive ? ACCENT : 'rgba(255,255,255,0.25)' }}
                >
                  {stat.label}
                </span>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
