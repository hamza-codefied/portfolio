'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useState, type FormEvent } from 'react';
import { profile } from '../data/resume';
import { PageHero } from '../components/ui/PageHero';
import { Reveal, staggerItem, StaggerGroup } from '../components/ui/Reveal';

const channels = [
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: '✉',
  },
  {
    label: 'Phone',
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s+/g, '')}`,
    icon: '☎',
  },
  {
    label: 'GitHub',
    value: 'hamza-codefied',
    href: profile.github,
    icon: '⌥',
  },
  {
    label: 'Location',
    value: 'Karachi, Pakistan',
    href: undefined,
    icon: '⊚',
  },
];

type Field = {
  name: string;
  label: string;
  type?: string;
  textarea?: boolean;
  required?: boolean;
};

const fields: Field[] = [
  { name: 'name', label: 'Your Name', required: true },
  { name: 'email', label: 'Email Address', type: 'email', required: true },
  { name: 'subject', label: 'Subject' },
  { name: 'message', label: 'Your Message', textarea: true, required: true },
];

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function Contact() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [focused, setFocused] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [feedback, setFeedback] = useState('');

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === 'submitting') return;

    setStatus('submitting');
    setFeedback('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name || '',
          email: values.email || '',
          subject: values.subject || '',
          message: values.message || '',
        }),
      });

      const data = (await res.json().catch(() => ({}))) as { error?: string };

      if (!res.ok) {
        setStatus('error');
        setFeedback(data.error || 'Something went wrong. Please try again.');
        return;
      }

      setStatus('success');
      setFeedback("Thanks for reaching out — I'll get back to you within a day.");
      setValues({});
    } catch {
      setStatus('error');
      setFeedback('Network error. Please check your connection and try again.');
    }
  }

  const isSubmitting = status === 'submitting';

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let's create something
            <br />
            <span className="text-gradient-gold">remarkable.</span>
          </>
        }
        description="Have a project, a role, or just want to say hi? Drop me a message and I'll get back to you within a day."
      />

      <section className="mx-auto max-w-6xl px-6 pb-32">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Contact channels */}
          <StaggerGroup className="flex flex-col gap-4">
            {channels.map((c) => {
              const Wrapper = c.href ? motion.a : motion.div;
              return (
                <Wrapper
                  key={c.label}
                  {...(c.href ? { href: c.href, target: c.href.startsWith('http') ? '_blank' : undefined, rel: 'noreferrer' } : {})}
                  variants={staggerItem}
                  whileHover={{ x: 6 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  className="group flex items-center gap-4 rounded-2xl border border-navy-700/60 bg-navy-900/40 p-5 transition-colors duration-300 hover:border-gold-500/40"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold-500/30 bg-navy-950 text-xl text-gold-400 transition-all duration-300 group-hover:scale-110 group-hover:border-gold-500/70">
                    {c.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-widest text-navy-400">{c.label}</p>
                    <p className="mt-0.5 truncate font-semibold text-navy-50 transition-colors duration-300 group-hover:text-gold-400">
                      {c.value}
                    </p>
                  </div>
                </Wrapper>
              );
            })}

            <Reveal delay={0.2}>
              <div className="mt-2 flex items-center gap-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>
                <p className="text-sm font-semibold text-emerald-200">Currently available for new projects</p>
              </div>
            </Reveal>
          </StaggerGroup>

          {/* Form */}
          <Reveal delay={0.1}>
            <form
              onSubmit={onSubmit}
              noValidate
              className="relative overflow-hidden rounded-3xl border border-navy-700/60 bg-navy-900/50 p-7 backdrop-blur-sm sm:p-9"
            >
              <div className="pointer-events-none absolute -top-24 right-0 h-56 w-56 rounded-full bg-gold-500/10 blur-[90px]" />

              <div className="relative grid gap-6 sm:grid-cols-2">
                {fields.map((field) => (
                  <div key={field.name} className={field.textarea ? 'sm:col-span-2' : ''}>
                    <label
                      htmlFor={field.name}
                      className={`mb-2 block text-xs font-bold uppercase tracking-widest transition-colors duration-300 ${
                        focused === field.name ? 'text-gold-400' : 'text-navy-400'
                      }`}
                    >
                      {field.label}
                      {field.required && <span className="text-gold-500"> *</span>}
                    </label>
                    <div className="relative">
                      {field.textarea ? (
                        <textarea
                          id={field.name}
                          rows={5}
                          required={field.required}
                          value={values[field.name] || ''}
                          onChange={(e) => setValues((v) => ({ ...v, [field.name]: e.target.value }))}
                          onFocus={() => setFocused(field.name)}
                          onBlur={() => setFocused(null)}
                          className="w-full resize-none rounded-xl border border-navy-700 bg-navy-950/60 px-4 py-3 text-navy-50 outline-none transition-colors duration-300 placeholder:text-navy-600 focus:border-gold-500/60"
                          placeholder={`Write ${field.label.toLowerCase()}...`}
                        />
                      ) : (
                        <input
                          id={field.name}
                          type={field.type || 'text'}
                          required={field.required}
                          value={values[field.name] || ''}
                          onChange={(e) => setValues((v) => ({ ...v, [field.name]: e.target.value }))}
                          onFocus={() => setFocused(field.name)}
                          onBlur={() => setFocused(null)}
                          className="w-full rounded-xl border border-navy-700 bg-navy-950/60 px-4 py-3 text-navy-50 outline-none transition-colors duration-300 placeholder:text-navy-600 focus:border-gold-500/60"
                          placeholder={`Enter ${field.label.toLowerCase()}...`}
                        />
                      )}
                      <motion.span
                        className="pointer-events-none absolute bottom-0 left-4 right-4 h-px bg-gold-500"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: focused === field.name ? 1 : 0 }}
                        style={{ originX: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <AnimatePresence>
                {feedback && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: 'auto' }}
                    exit={{ opacity: 0, y: -8, height: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="relative overflow-hidden"
                  >
                    <p
                      className={`mt-6 rounded-xl border p-4 text-sm font-semibold ${
                        status === 'success'
                          ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
                          : 'border-red-500/30 bg-red-500/10 text-red-200'
                      }`}
                    >
                      {feedback}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={isSubmitting ? undefined : { scale: 1.02, y: -2 }}
                whileTap={isSubmitting ? undefined : { scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                className="group relative mt-8 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gold-500 px-8 py-4 text-sm font-bold text-navy-950 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-gold-300 via-gold-400 to-gold-300 transition-transform duration-500 group-hover:translate-x-0" />
                <span className="relative z-10 flex items-center gap-2">
                  {isSubmitting ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-navy-950/40 border-t-navy-950" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </>
                  )}
                </span>
              </motion.button>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
