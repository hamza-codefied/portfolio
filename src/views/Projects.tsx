'use client';

import { motion } from 'framer-motion';
import { projects } from '../data/resume';
import { PageHero } from '../components/ui/PageHero';
import { ProjectCard } from '../components/ui/ProjectCard';
import { staggerContainer } from '../components/ui/Reveal';

export default function Projects() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title={
          <>
            Things I've <span className="text-gradient-gold">built.</span>
          </>
        }
        description="A collection of live products I've designed and developed — from SaaS platforms to e-commerce storefronts."
      />

      <section className="mx-auto max-w-6xl px-6 pb-32">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i} />
          ))}
        </motion.div>
      </section>
    </>
  );
}
