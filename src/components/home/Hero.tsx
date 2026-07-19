'use client';

import { motion } from 'framer-motion';
import { profile } from '../../data/resume';
import { Button } from '../ui/Button';
import { KineticGrid } from './KineticGrid';

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-6 pt-32 pb-20">
      <KineticGrid trail={false} />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 font-black leading-[1.05] tracking-tight text-navy-50"
          style={{ fontSize: 'clamp(2.75rem, 7vw, 4rem)' }}
        >
          Building Interfaces <br /> That Feel{' '}
          <span className="text-gradient-gold relative inline-block">Alive.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-50"
        >
          I'm <span className="font-semibold text-gradient-gold">{profile.name}</span>, a{' '}
          {profile.role.toLowerCase()} passionate about building scalable, high-performance web applications
          from concept to deployment. I specialize in crafting modern full-stack solutions using JavaScript
          and TypeScript, transforming ideas into secure, intuitive, and production-ready digital products.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Button to="/projects">View My Work</Button>
          <Button to="/about" variant="ghost">
            About Me
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
