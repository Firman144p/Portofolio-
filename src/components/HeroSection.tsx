import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Moon, Play, Sun } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { getPortfolioContent, SITE_IDENTITY } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { ProjectArtwork } from './ProjectArtwork';
import { RevealItem, RevealStaggerGroup } from './RevealSection';

interface HeroSectionProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenProject: (id: number) => void;
  onOpenIntroVideo?: () => void;
  introRevealed?: boolean;
}

export function HeroSection({
  isDark,
  onToggleTheme,
  onOpenProject,
  onOpenIntroVideo,
  introRevealed = true,
}: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const { lang } = useLanguage();
  const content = getPortfolioContent(lang);

  const [roleIndex, setRoleIndex] = useState(0);
  const [showcaseIndex, setShowcaseIndex] = useState(0);

  const featuredProjects = content.projects.slice(0, 3);
  const safeShowcaseIndex = featuredProjects.length > 0 ? showcaseIndex % featuredProjects.length : 0;
  const activeProject = featuredProjects[safeShowcaseIndex];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % content.roles.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [content.roles.length]);

  const marqueeItems = content.services.map((s) => s.title);

  return (
    <section
      id="home"
      className="relative pt-28 pb-0 md:pt-36 overflow-hidden studio-dot-grid"
    >
      {/* Subtle studio lighting gradient */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full blur-3xl opacity-20"
        style={{
          background:
            'radial-gradient(circle, var(--accent-primary) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-[1200px] mx-auto px-6">
        {/* Top split-screen hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Monumental Editorial Typography */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={introRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between gap-8"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs sm:text-sm font-medium text-[var(--text-secondary)]">
                  <span>{SITE_IDENTITY.location}</span>
                  <span className="mx-2 text-[var(--text-muted)]" aria-hidden="true">
                    ·
                  </span>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={content.roles[roleIndex]}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="inline-block text-[var(--accent-primary)] font-semibold"
                    >
                      {content.roles[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </p>

                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-label={isDark ? content.hero.activateLight : content.hero.activateDark}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                  <span>{isDark ? content.hero.lightMode : content.hero.darkMode}</span>
                </button>
              </div>

              <h1 className="font-display text-[clamp(2.75rem,5.4vw,4.75rem)] font-extrabold leading-[1.02] tracking-tight text-[var(--text-primary)] text-balance">
                {SITE_IDENTITY.brand}
                <span className="block font-display font-bold tracking-tight text-[clamp(2.15rem,4.2vw,3.65rem)] text-[var(--accent-primary)] mt-1.5">
                  {SITE_IDENTITY.role}
                </span>
              </h1>

              <p className="text-base md:text-lg text-[var(--text-secondary)] max-w-[54ch] leading-relaxed">
                {content.heroDescription}
              </p>
            </div>

            <div className="space-y-6 pt-2">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#portfolio"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] transition-all duration-150 whitespace-nowrap shrink-0 shadow-lg shadow-blue-500/20"
                >
                  {content.hero.viewPortfolio}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={SITE_IDENTITY.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-[var(--text-primary)] hover:border-[var(--text-muted)] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  {content.hero.hireMe}
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                {onOpenIntroVideo && (
                  <button
                    type="button"
                    onClick={onOpenIntroVideo}
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold border border-[var(--border-hairline)] bg-[var(--surface-subtle)]/70 text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 text-[var(--accent-primary)] fill-current" aria-hidden="true" />
                    <span>{content.hero.watchIntro}</span>
                  </button>
                )}
              </div>

              {/* Quick direct social links row */}
              <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--text-muted)] pt-2">
                <a
                  href={SITE_IDENTITY.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--text-primary)] transition-colors"
                >
                  GitHub
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={SITE_IDENTITY.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--text-primary)] transition-colors"
                >
                  LinkedIn
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={SITE_IDENTITY.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--text-primary)] transition-colors"
                >
                  {SITE_IDENTITY.instagramHandle}
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right column: Interactive Live Showcase Stage */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.98 }}
            animate={
              introRevealed
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 28, scale: 0.98 }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : 0.65,
              delay: prefersReducedMotion ? 0 : 0.12,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-6 flex"
          >
            <div className="w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-elevated)] overflow-hidden flex flex-col justify-between shadow-xl shadow-black/5 dark:shadow-black/30">
              {/* Showcase Deck Switcher Bar */}
              <div className="px-4 py-3 border-b border-[var(--border-hairline)] flex items-center justify-between gap-3 bg-[var(--surface-subtle)]/60">
                <div className="flex items-center gap-1 overflow-x-auto" role="tablist" aria-label={content.hero.selectFeatured}>
                  {featuredProjects.map((proj, idx) => {
                    const isSelected = idx === showcaseIndex;
                    return (
                      <button
                        key={proj.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setShowcaseIndex(idx)}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isSelected
                            ? 'bg-[var(--surface-elevated)] text-[var(--text-primary)] border border-[var(--border-hairline)]'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <span className="font-mono-tabular text-[11px] mr-1.5 text-[var(--accent-primary)]">
                          0{idx + 1}
                        </span>
                        {proj.categoryLabel}
                      </button>
                    );
                  })}
                </div>

                {featuredProjects.length > 1 && (
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      aria-label={content.hero.prevProject}
                      onClick={() =>
                        setShowcaseIndex((prev) => (prev - 1 + featuredProjects.length) % featuredProjects.length)
                      }
                      className="w-7 h-7 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-elevated)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label={content.hero.nextProject}
                      onClick={() => setShowcaseIndex((prev) => (prev + 1) % featuredProjects.length)}
                      className="w-7 h-7 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-elevated)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              {/* Animated Project Stage */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${lang}-${activeProject.id}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex-1 flex flex-col justify-between"
                >
                  <ProjectArtwork project={activeProject} size="sm" />

                  <div className="p-6 flex flex-col justify-between gap-4 flex-1">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                        <span className="font-medium text-[var(--accent-primary)]">
                          {activeProject.categoryLabel}
                        </span>
                        <span className="font-mono-tabular">{activeProject.techs.join(' · ')}</span>
                      </div>
                      <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                        {activeProject.name}
                      </h2>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        {activeProject.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[var(--border-hairline)]">
                      <button
                        type="button"
                        onClick={() => onOpenProject(activeProject.id)}
                        className="text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors duration-150 cursor-pointer"
                      >
                        {content.hero.viewCaseStudy}
                      </button>
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)] hover:underline whitespace-nowrap shrink-0"
                      >
                        {content.hero.liveDemo}
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column KPI strip below hero split */}
        <RevealStaggerGroup
          staggerDelay={0.07}
          className="mt-14 py-8 border-t border-[var(--border-hairline)] grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
        >
          {content.stats.map((stat, idx) => (
            <RevealItem key={idx} className="space-y-1">
              <div className="font-mono-tabular text-2xl md:text-3xl font-semibold text-[var(--text-primary)]">
                {stat.value}
              </div>
              <div className="text-xs md:text-sm text-[var(--text-muted)]">{stat.label}</div>
            </RevealItem>
          ))}
        </RevealStaggerGroup>
      </div>

      {/* Architectural Editorial Marquee Divider */}
      <div className="border-t border-[var(--border-hairline)] bg-[var(--surface-elevated)] py-3.5 overflow-hidden">
        <div className="animate-marquee-ribbon items-center gap-8 text-xs font-medium text-[var(--text-muted)]">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((title, idx) => (
            <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{title}</span>
              <span className="text-[var(--accent-primary)]" aria-hidden="true">
                ·
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
