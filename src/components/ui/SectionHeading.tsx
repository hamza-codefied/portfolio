import { Reveal } from './Reveal';

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
};

export function SectionHeading({ eyebrow, title, description, align = 'left' }: SectionHeadingProps) {
  const isCenter = align === 'center';

  return (
    <div className={isCenter ? 'text-center' : 'text-left'}>
      <Reveal>
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.3em] text-gold-400">
          <span className="h-px w-8 bg-gold-500" />
          {eyebrow}
          {isCenter && <span className="h-px w-8 bg-gold-500" />}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-4 font-black text-3xl sm:text-4xl md:text-5xl tracking-tight text-navy-50">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p className={`mt-4 text-navy-300 text-base sm:text-lg leading-relaxed ${isCenter ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`}>
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
