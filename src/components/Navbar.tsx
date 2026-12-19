import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, Variants } from 'framer-motion';
import { getPortfolioContent, SITE_IDENTITY } from '../data/portfolioData';
import { Language, useLanguage } from '../context/LanguageContext';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface NavbarProps {
  introRevealed?: boolean;
}

export function Navbar({ introRevealed = true }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { lang, setLang } = useLanguage();
  const content = getPortfolioContent(lang);

  const navItems = [
    { label: content.nav.about, href: '#about' },
    { label: content.nav.services, href: '#services' },
    { label: content.nav.techStack, href: '#techstack' },
    { label: content.nav.portfolio, href: '#portfolio' },
    { label: content.nav.contact, href: '#contact' },
  ];

  const mobileLinks = [{ label: content.nav.home, href: '#home' }, ...navItems];

  const handleSelectLanguage = (next: Language) => {
    setLang(next);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const listVariants: Variants = {
    closed: {
      transition: {
        staggerChildren: 0.02,
        staggerDirection: -1,
      },
    },
    open: {
      transition: {
        staggerChildren: 0.045,
        delayChildren: 0.06,
      },
    },
  };

  const itemVariants: Variants = {
    closed: { opacity: 0, x: -12 },
    open: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.28, ease: EASE_OUT_EXPO },
    },
  };

  return (
    <>
      <motion.header
        initial={prefersReducedMotion ? false : { opacity: 0, y: -14 }}
        animate={introRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: -14 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: EASE_OUT_EXPO }}
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
          scrolled || mobileOpen
            ? 'bg-[var(--surface-canvas)]/92 backdrop-blur-md border-b border-[var(--border-hairline)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-3 md:gap-8">
          {/* Zone 1: Brand Emblem + Wordmark */}
          <a
            href="#home"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center gap-2 sm:gap-2.5 font-display text-base sm:text-lg font-bold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-primary)]"
          >
            <img
              src="/logo.png"
              alt=""
              width={32}
              height={32}
              className="w-7 h-7 sm:w-8 sm:h-8 object-contain shrink-0 drop-shadow-[0_1px_2px_rgba(9,9,11,0.35)] dark:drop-shadow-none"
              aria-hidden="true"
            />
            <span>
              {SITE_IDENTITY.brand}
              <span className="text-[var(--accent-primary)]">.</span>
            </span>
          </a>

          {/* Zone 2: Primary Navigation Links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[var(--accent-primary)] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-primary)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Language Switcher + Primary Action (+ Animated Mobile Menu Trigger) */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <div
              role="group"
              aria-label={content.nav.switchLang}
              className="inline-flex items-center p-0.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-elevated)]/90 shrink-0"
            >
              {(['id', 'en'] as const).map((code) => {
                const isActive = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleSelectLanguage(code)}
                    aria-pressed={isActive}
                    className={`relative px-2 py-1 rounded-md font-mono-tabular text-[11px] font-semibold uppercase tracking-wide transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent-primary)] ${
                      isActive
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {code}
                  </button>
                );
              })}
            </div>

            <a
              href={SITE_IDENTITY.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
            >
              {content.nav.hireMe}
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? content.nav.closeMenu : content.nav.openMenu}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex flex-col items-center justify-center gap-[5px] w-10 h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-[var(--text-primary)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
            >
              <motion.span
                animate={
                  mobileOpen
                    ? { rotate: 45, y: 6.5 }
                    : { rotate: 0, y: 0 }
                }
                transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: EASE_OUT_EXPO }}
                className="block w-5 h-[1.5px] bg-current rounded-full origin-center"
              />
              <motion.span
                animate={
                  mobileOpen
                    ? { opacity: 0, scaleX: 0.4 }
                    : { opacity: 1, scaleX: 1 }
                }
                transition={{ duration: prefersReducedMotion ? 0 : 0.16, ease: EASE_OUT_EXPO }}
                className="block w-5 h-[1.5px] bg-current rounded-full"
              />
              <motion.span
                animate={
                  mobileOpen
                    ? { rotate: -45, y: -6.5 }
                    : { rotate: 0, y: 0 }
                }
                transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: EASE_OUT_EXPO }}
                className="block w-5 h-[1.5px] bg-current rounded-full origin-center"
              />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: EASE_OUT_EXPO }}
            className="fixed inset-0 z-30 md:hidden bg-[var(--surface-canvas)]/98 backdrop-blur-lg pt-22 px-6 pb-8 flex flex-col justify-between overflow-y-auto"
          >
            <motion.nav
              variants={prefersReducedMotion ? undefined : listVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="flex flex-col"
              aria-label="Mobile Navigation"
            >
              {mobileLinks.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  variants={prefersReducedMotion ? undefined : itemVariants}
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 border-b border-[var(--border-hairline)] flex items-baseline justify-between group"
                >
                  <span className="font-display text-2xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                    {item.label}
                  </span>
                  <span className="font-mono-tabular text-xs text-[var(--text-muted)]">
                    0{idx}
                  </span>
                </motion.a>
              ))}
            </motion.nav>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.25, delay: 0.16, ease: EASE_OUT_EXPO }}
              className="pt-6 space-y-3"
            >
              <a
                href={SITE_IDENTITY.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] transition-colors"
              >
                {content.nav.hireMeWhatsapp}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
