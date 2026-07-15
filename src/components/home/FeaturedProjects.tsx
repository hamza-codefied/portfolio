import { projects } from '../../data/resume';
import { staggerContainer } from '../ui/Reveal';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { SectionHeading } from '../ui/SectionHeading';
import { ProjectCard } from '../ui/ProjectCard';
import { ArrowUpRightIcon } from '../ui/icons';
import { FeaturedProjectCard } from './FeaturedProjectCard';

import aiProResumeImg from '../../assets/projects/aiproresume/1.png';
import cognitiveImg from '../../assets/projects/cognitive/1.png';
import chargedImg from '../../assets/projects/charged/1.png';
import codefiedImg from '../../assets/projects/codefied/1.png';
import vocaImg from '../../assets/projects/voca/1.png';
import sprintoImg from '../../assets/projects/sprinto/1.png';

const projectImages: Record<string, string> = {
  'AI Pro Resume': aiProResumeImg,
  'Cognitive IT Solutions': cognitiveImg,
  Charged: chargedImg,
  Codefied: codefiedImg,
  Voca: vocaImg,
  Sprinto: sprintoImg,
};

function ViewAllButton({ fullWidth = false }: { fullWidth?: boolean }) {
  return (
    <motion.div whileHover="hover" whileTap={{ scale: 0.97 }} className={fullWidth ? 'w-full' : 'inline-block'}>
      <Link
        to="/projects"
        className={`group relative flex items-center gap-3 overflow-hidden rounded-full border border-white/15 bg-white/[0.04] py-2 pl-6 pr-2 text-sm font-bold text-navy-50 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] transition-colors duration-300 hover:border-gold-500/60 hover:bg-white/[0.08] ${
          fullWidth ? 'w-full justify-center' : ''
        }`}
      >
        <span className="absolute inset-0 -z-10 bg-gold-500/0 transition-colors duration-300 group-hover:bg-gold-500/10" />
        View All
        <motion.span
          variants={{ hover: { rotate: 45, scale: 1.08 } }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-500 text-navy-950"
        >
          <ArrowUpRightIcon className="h-4 w-4" />
        </motion.span>
      </Link>
    </motion.div>
  );
}

export function FeaturedProjects() {
  const featured = projects.filter((project) => project.featured);

  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects that shipped."
          description="A snapshot of production apps I've helped design, build, and ship."
        />
        <div className="hidden sm:block">
          <ViewAllButton />
        </div>
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="mt-14 grid gap-x-10 gap-y-16 md:grid-cols-3"
      >
        {featured.map((project, i) =>
          projectImages[project.name] ? (
            <FeaturedProjectCard
              key={project.name}
              project={project}
              index={i}
              image={projectImages[project.name]}
            />
          ) : (
            <ProjectCard key={project.name} project={project} index={i} />
          ),
        )}
      </motion.div>

      <div className="mt-10 sm:hidden">
        <ViewAllButton fullWidth />
      </div>
    </section>
  );
}
