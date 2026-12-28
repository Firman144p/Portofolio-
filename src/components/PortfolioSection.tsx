import React, { useMemo, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { getPortfolioContent, ProjectCategory } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { ProjectArtwork } from './ProjectArtwork';
import { RevealSection } from './RevealSection';

interface PortfolioSectionProps {
  selectedProjectId: number | null;
  onSelectProjectId: (id: number | null) => void;
}

export function PortfolioSection({ selectedProjectId, onSelectProjectId }: PortfolioSectionProps) {
  const { lang } = useLanguage();
  const content = getPortfolioContent(lang);
  const [activeFilter, setActiveFilter] = useState<'all' | ProjectCategory>('all');

  const filters = useMemo(() => {
    const activeCategories = new Set(content.projects.map((p) => p.category));
    const allFilters: { id: 'all' | ProjectCategory; label: string }[] = [
      { id: 'all', label: content.portfolioSection.filters.all },
      { id: 'medical', label: content.portfolioSection.filters.medical },
      { id: 'webapp', label: content.portfolioSection.filters.webapp },
      { id: 'business', label: content.portfolioSection.filters.business },
      { id: 'landing', label: content.portfolioSection.filters.landing },
    ];
    return allFilters.filter((f) => f.id === 'all' || activeCategories.has(f.id));
  }, [content.projects, content.portfolioSection.filters]);

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'all') return content.projects;
    return content.projects.filter((p) => p.category === activeFilter);
  }, [activeFilter, content.projects]);

  const selectedProject = useMemo(
    () =>
      selectedProjectId !== null
        ? content.projects.find((p) => p.id === selectedProjectId) ?? null
        : null,
    [selectedProjectId, content.projects]
  );

  return (
    <>
      <section
        id="portfolio"
        className="py-20 md:py-28 bg-[var(--surface-elevated)]"
      >
        <div className="max-w-[1200px] mx-auto px-6">
          <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3">
              <p className="font-mono-tabular text-xs font-medium tracking-wide text-[var(--accent-primary)]">
                {content.portfolioSection.eyebrow}
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[var(--text-primary)] text-balance">
                {content.portfolioSection.heading}
              </h2>
              <p className="text-sm md:text-base text-[var(--text-secondary)]">
                {content.portfolioSection.subtitle}
              </p>
            </div>

            {/* Interactive Segmented Filter Controls with motion layoutId */}
            {content.projects.length > 1 && (
              <div
                role="tablist"
                aria-label={content.portfolioSection.filterLabel}
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-hairline)] self-start"
              >
                {filters.map((filter) => {
                  const isActive = activeFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(filter.id)}
                      className={`relative px-4 py-2 rounded-lg text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'text-[var(--text-primary)]'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="portfolioFilterPill"
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-[var(--surface-elevated)] border border-[var(--border-hairline)]"
                        />
                      )}
                      <span className="relative z-10">{filter.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </RevealSection>

          {/* Bento-inspired editorial grid / spotlight */}
          <motion.div
            layout
            className={
              visibleProjects.length === 1
                ? 'grid grid-cols-1'
                : visibleProjects.length === 2
                  ? 'grid grid-cols-1 md:grid-cols-2 gap-6'
                  : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
            }
          >
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, index) => {
                const isSingle = visibleProjects.length === 1;
                const isLead = visibleProjects.length >= 3 && activeFilter === 'all' && index === 0;
                return (
                  <motion.article
                    layout
                    key={project.id}
                    initial={{ opacity: 0, y: 18, scale: 0.98 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{
                      duration: 0.42,
                      delay: Math.min(index * 0.07, 0.28),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`group rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-canvas)] overflow-hidden transition-colors duration-200 hover:border-[var(--accent-primary)] ${
                      isSingle
                        ? 'grid grid-cols-1 lg:grid-cols-12'
                        : `flex flex-col justify-between ${isLead ? 'md:col-span-2 lg:col-span-2' : ''}`
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectProjectId(project.id)}
                      aria-label={content.portfolioSection.viewDetailAria(project.name)}
                      className={`block w-full text-left cursor-pointer ${
                        isSingle ? 'lg:col-span-7 lg:h-full' : ''
                      }`}
                    >
                      <ProjectArtwork
                        project={project}
                        size={isLead || isSingle ? 'lg' : 'md'}
                        fullHeight={isSingle}
                      />
                    </button>

                    <div
                      className={`flex flex-col justify-between ${
                        isSingle ? 'lg:col-span-5 lg:border-l lg:border-[var(--border-hairline)]' : 'flex-1'
                      }`}
                    >
                      <div className={isSingle ? 'p-7 sm:p-9 space-y-4' : 'p-6 space-y-2.5'}>
                        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
                          <span className="font-semibold text-[var(--accent-primary)]">
                            {project.categoryLabel}
                          </span>
                          <span className="font-mono-tabular truncate">
                            {project.techs.join(' · ')}
                          </span>
                        </div>
                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                          {project.name}
                        </h3>
                        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                          {project.description}
                        </p>
                        {isSingle && (
                          <div className="font-mono-tabular text-xs text-[var(--text-muted)] pt-1">
                            {project.domainHost}
                          </div>
                        )}
                      </div>

                      <div className="px-6 sm:px-8 py-4 border-t border-[var(--border-hairline)] flex items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => onSelectProjectId(project.id)}
                          className="px-4 py-2 rounded-lg text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-[var(--text-primary)] hover:border-[var(--text-muted)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {content.portfolioSection.detail}
                        </button>

                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] hover:underline whitespace-nowrap shrink-0"
                        >
                          {content.portfolioSection.liveDemo}
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Project Lightbox Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
            onClick={(e) => {
              if (e.target === e.currentTarget) onSelectProjectId(null);
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-2xl rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-elevated)] overflow-hidden shadow-2xl"
            >
              <div className="relative">
                <ProjectArtwork project={selectedProject} size="lg" />
                <button
                  type="button"
                  onClick={() => onSelectProjectId(null)}
                  aria-label={content.portfolioSection.closeModalAria}
                  className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-black/65 text-white border border-white/20 flex items-center justify-center hover:bg-black/85 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                    <span className="font-semibold text-[var(--accent-primary)]">
                      {selectedProject.categoryLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{selectedProject.techs.join(' · ')}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{selectedProject.domainHost}</span>
                  </div>
                  <h3 id="project-modal-title" className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                    {selectedProject.name}
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    {content.portfolioSection.liveDemo}
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectProjectId(null)}
                    className="px-4 py-2.5 rounded-lg text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    {content.portfolioSection.close}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
