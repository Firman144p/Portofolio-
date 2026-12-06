import React, { useMemo, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolioData';
import { ProjectArtwork } from './ProjectArtwork';
import { RevealSection } from './RevealSection';

interface PortfolioSectionProps {
  selectedProject: ProjectItem | null;
  onSelectProject: (project: ProjectItem | null) => void;
}

const FILTERS: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'medical', label: 'Medical' },
  { id: 'business', label: 'Business' },
  { id: 'landing', label: 'Landing Page' },
];

export function PortfolioSection({ selectedProject, onSelectProject }: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | ProjectCategory>('all');

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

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
                04. Portfolio
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[var(--text-primary)] text-balance">
                Project Terbaru
              </h2>
              <p className="text-sm md:text-base text-[var(--text-secondary)]">
                Beberapa project yang telah berhasil saya selesaikan.
              </p>
            </div>

            {/* Interactive Segmented Filter Controls with motion layoutId */}
            <div
              role="tablist"
              aria-label="Filter kategori portfolio"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-hairline)] self-start"
            >
              {FILTERS.map((filter) => {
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
          </RevealSection>

          {/* Bento-inspired editorial grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, index) => {
                const isLead = activeFilter === 'all' && index === 0;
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
                    className={`group rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-canvas)] overflow-hidden flex flex-col justify-between transition-colors duration-200 hover:border-[var(--accent-primary)] ${
                      isLead ? 'md:col-span-2 lg:col-span-2' : ''
                    }`}
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        aria-label={`Lihat detail ${project.name}`}
                        className="block w-full text-left cursor-pointer"
                      >
                        <ProjectArtwork project={project} size={isLead ? 'lg' : 'md'} />
                      </button>

                      <div className="p-6 space-y-2.5">
                        <div className="flex items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
                          <span className="font-semibold text-[var(--accent-primary)]">
                            {project.categoryLabel}
                          </span>
                          <span className="font-mono-tabular truncate">
                            {project.techs.join(' · ')}
                          </span>
                        </div>
                        <h3 className="font-display text-xl md:text-2xl font-bold text-[var(--text-primary)]">
                          {project.name}
                        </h3>
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                          {project.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 py-4 border-t border-[var(--border-hairline)] flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="px-4 py-2 rounded-lg text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-[var(--text-primary)] hover:border-[var(--text-muted)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Detail
                      </button>

                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] hover:underline whitespace-nowrap shrink-0"
                      >
                        Live Demo
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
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
              if (e.target === e.currentTarget) onSelectProject(null);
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
                  onClick={() => onSelectProject(null)}
                  aria-label="Tutup detail project"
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
                    Live Demo
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectProject(null)}
                    className="px-4 py-2.5 rounded-lg text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    Tutup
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
