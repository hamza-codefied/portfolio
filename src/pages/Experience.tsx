import { motion } from 'framer-motion';
import { education, experience } from '../data/resume';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';

export default function Experience() {
  return (
    <>
      <PageHero
        eyebrow="Career Path"
        title={
          <>
            Where I've <span className="text-gradient-gold">worked.</span>
          </>
        }
        description="A timeline of the teams I've worked with and the education that got me here."
      />

      <section className="mx-auto max-w-4xl px-6 pb-28">
        <SectionHeading eyebrow="Work Experience" title="Professional journey" align="left" />

        <div className="relative mt-14">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            style={{ originY: 0 }}
            className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-gold-500 via-navy-600 to-transparent sm:left-[11px]"
          />

          <div className="space-y-14">
            {experience.map((job, i) => (
              <div key={job.role + job.start} className="relative pl-8 sm:pl-12">
                <Reveal delay={i * 0.1}>
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + 0.2, type: 'spring', stiffness: 300, damping: 18 }}
                    className={`absolute left-0 top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 sm:h-6 sm:w-6 ${
                      i === 0 ? 'border-gold-500 bg-navy-950' : 'border-navy-600 bg-navy-950'
                    }`}
                  >
                    {i === 0 && <span className="h-2 w-2 rounded-full bg-gold-500" />}
                  </motion.span>

                  <div className="rounded-2xl border border-navy-700/60 bg-navy-900/40 p-7 transition-colors duration-300 hover:border-gold-500/30">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="font-black text-xl text-navy-50 sm:text-2xl">{job.role}</h3>
                      <span className="inline-flex items-center rounded-full border border-gold-500/30 px-3.5 py-1 text-xs font-bold text-gold-400">
                        {job.start} — {job.end}
                      </span>
                    </div>
                    <p className="mt-1.5 font-semibold text-navy-300">
                      {job.company} <span className="text-navy-500">· {job.location}</span>
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-navy-400">{job.description}</p>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-32">
        <SectionHeading eyebrow="Academics" title="Education" align="left" />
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
