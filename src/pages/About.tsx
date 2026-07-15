import { motion } from 'framer-motion';
import { education, profile, skillGroups } from '../data/resume';
import { Button } from '../components/ui/Button';
import { PageHero } from '../components/ui/PageHero';
import { Reveal, staggerContainer, staggerItem, StaggerGroup } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';

const values = [
  {
    title: 'Pixel-perfect craft',
    text: 'I obsess over spacing, motion timing, and micro-interactions until the interface feels inevitable.',
  },
  {
    title: 'Performance-minded',
    text: 'Every component is built with load time, accessibility, and Core Web Vitals in mind.',
  },
  {
    title: 'Design-to-code fluency',
    text: 'I translate Figma files into reusable, type-safe React components without losing design intent.',
  },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Me"
        title={
          <>
            The developer behind
            <br />
            the <span className="text-gradient-gold">pixels.</span>
          </>
        }
      />

      <section className="mx-auto max-w-6xl px-6 pb-28">
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <Reveal>
            <div className="relative mx-auto w-full max-w-sm lg:sticky lg:top-32">
              <div className="animate-float absolute -inset-4 rounded-[2.5rem] border border-gold-500/20" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] border border-navy-700/60 bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.7)]">
                <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
                  <span className="flex h-24 w-24 items-center justify-center rounded-full border border-gold-500/40 text-4xl font-black text-gold-400">
                    HA
                  </span>
                  <p className="mt-2 font-black text-2xl text-navy-50">{profile.name}</p>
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
                Since 2023, I've worked across agencies and product teams — from SaaS resume builders to
                e-commerce platforms — turning designs into interfaces that are fast, responsive, and a
                pleasure to use. I care about the details that make software feel premium.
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

      <section className="mx-auto max-w-6xl px-6 pb-28">
        <SectionHeading
          eyebrow="Toolkit"
          title="Technical skills"
          description="The languages, frameworks, and tools I use to design and build production interfaces."
        />

        <div className="mt-12 space-y-10">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.label} delay={gi * 0.08}>
              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-navy-400">{group.label}</p>
                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.4 }}
                  className="mt-4 flex flex-wrap gap-3"
                >
                  {group.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      variants={staggerItem}
                      whileHover={{ y: -4, scale: 1.05, borderColor: 'rgba(201,167,54,0.6)' }}
                      className="cursor-default rounded-full border border-navy-700 bg-navy-900/60 px-5 py-2.5 text-sm font-semibold text-navy-100 transition-colors duration-200"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </motion.div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-32">
        <SectionHeading eyebrow="Background" title="Education" />
        <div className="mt-10 space-y-5">
          {education.map((edu) => (
            <Reveal key={edu.school}>
              <div className="flex flex-col justify-between gap-3 rounded-2xl border border-navy-700/60 bg-navy-900/40 p-7 sm:flex-row sm:items-center">
                <div>
                  <p className="font-black text-xl text-navy-50">{edu.school}</p>
                  <p className="mt-1 text-navy-400">{edu.field}</p>
                </div>
                <span className="inline-flex w-fit items-center rounded-full border border-gold-500/30 px-4 py-1.5 text-xs font-bold text-gold-400">
                  {edu.start} — {edu.end}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
