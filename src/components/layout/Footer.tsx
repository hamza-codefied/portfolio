import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { navLinks, profile } from '../../data/resume';
import { Logo } from '../ui/Logo';
import { GithubIcon, MailIcon, PhoneIcon } from '../ui/icons';

const socials = [
  { label: 'GitHub', href: profile.github, icon: GithubIcon },
  { label: 'Email', href: `mailto:${profile.email}`, icon: MailIcon },
  { label: 'Phone', href: `tel:${profile.phone.replace(/\s+/g, '')}`, icon: PhoneIcon },
];

export function Footer() {
  return (
    <footer className="relative mt-20 border-t border-navy-800/80">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/60 to-transparent" />

      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <NavLink to="/" className="group inline-flex items-center gap-1">
              <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl transition-all duration-300 group-hover:shadow-[0_0_20px_-4px_rgba(201,167,54,0.5)]">
                <Logo className="h-full w-full transition-transform duration-500 group-hover:scale-110" />
              </span>
              <span className="text-xl font-extrabold text-navy-50">
                amza<span className="text-gold-500">.</span>
              </span>
            </NavLink>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-navy-300">
              {profile.tagline} Based in {profile.location.split(',').slice(1, 3).join(',').trim()}, open to
              remote opportunities worldwide.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  whileHover={{ y: -3, scale: 1.08 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-700 text-navy-300 transition-colors duration-300 hover:border-gold-500/60 hover:text-gold-400"
                >
                  <s.icon className="h-4 w-4" />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold-400">Navigate</p>
            <ul className="mt-5 space-y-3">
              {[...navLinks, { label: 'Contact', to: '/contact' }].map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className="group inline-flex items-center gap-2 text-sm text-navy-300 transition-colors duration-300 hover:text-navy-50"
                  >
                    <span className="h-px w-3 bg-navy-600 transition-all duration-300 group-hover:w-5 group-hover:bg-gold-500" />
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold-400">Contact</p>
            <ul className="mt-5 space-y-3 text-sm text-navy-300">
              <li>
                <a href={`mailto:${profile.email}`} className="transition-colors duration-300 hover:text-gold-400">
                  {profile.email}
                </a>
              </li>
              <li>
                <a href={`tel:${profile.phone.replace(/\s+/g, '')}`} className="transition-colors duration-300 hover:text-gold-400">
                  {profile.phone}
                </a>
              </li>
              <li className="text-navy-400">{profile.location}</li>
            </ul>
          </div>
        </div>

       
      </div>
    </footer>
  );
}
