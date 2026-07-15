import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { navLinks } from '../../data/resume';
import { Logo } from '../ui/Logo';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'py-3' : 'py-5'}`}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-32 backdrop-blur-md [mask-image:linear-gradient(to_bottom,black,black_40%,transparent)] sm:h-36"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div
          className={`relative flex items-center justify-between rounded-full px-4 transition-all duration-500 sm:px-5 ${
            scrolled
              ? 'border border-white/10 bg-navy-950/60 py-2.5 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.7)] backdrop-blur-2xl backdrop-saturate-150'
              : 'border border-white/5 bg-white/[0.02] py-3 backdrop-blur-md'
          }`}
        >
          {/* Glassy top highlight */}
          <span className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

          <NavLink to="/" className="group flex items-center gap-1">
            <span className="relative w-8 h-8 flex items-center justify-center overflow-hidden rounded-xl transition-all duration-300 group-hover:shadow-[0_0_20px_-4px_rgba(201,167,54,0.5)]">
              <Logo className="h-full w-full" />
            </span>
            <span className="hidden text-[30px] font-extrabold tracking-tight text-navy-50 sm:inline">
              amza<span className="text-gold-500">.</span>
            </span>
          </NavLink>

          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative px-4 py-2 text-sm font-semibold tracking-wide transition-colors duration-300 ${
                    isActive ? 'text-gold-400' : 'text-navy-200 hover:text-navy-50'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-3 -bottom-0.5 h-px bg-gold-500"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:block">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} className="inline-block">
              <NavLink
                to="/contact"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gold-500 px-5 py-2.5 text-sm font-bold text-navy-950"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-gold-300 via-gold-400 to-gold-300 transition-transform duration-500 group-hover:translate-x-0" />
                <span className="relative z-10">Let's Talk</span>
              </NavLink>
            </motion.div>
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((v) => !v)}
            className="relative flex h-9 w-9 flex-col items-center justify-center gap-[5px] md:hidden"
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 6.5 } : { rotate: 0, y: 0 }}
              className="h-px w-6 bg-navy-50"
            />
            <motion.span animate={menuOpen ? { opacity: 0 } : { opacity: 1 }} className="h-px w-6 bg-navy-50" />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -6.5 } : { rotate: 0, y: 0 }}
              className="h-px w-6 bg-navy-50"
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mx-4 mt-3 overflow-hidden rounded-3xl border border-white/10 bg-navy-950/80 p-6 backdrop-blur-2xl md:hidden"
          >
            <nav className="flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.3 }}
                >
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-3 text-base font-semibold ${
                        isActive ? 'bg-gold-500/10 text-gold-400' : 'text-navy-100'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
              <NavLink
                to="/contact"
                className="mt-3 inline-flex items-center justify-center rounded-full bg-gold-500 px-5 py-3 text-sm font-bold text-navy-950"
              >
                Let's Talk
              </NavLink>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
