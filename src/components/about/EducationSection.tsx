'use client';

import { education } from '../../data/resume';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function EducationSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeading eyebrow="Background" title="Education" />
      <div className="mt-10 space-y-5">
        {education.map((edu) => (
          <Reveal key={`${edu.school}-${edu.field}`}>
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
  );
}
