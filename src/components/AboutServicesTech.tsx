import React, { useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { getPortfolioContent, SKILLS } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { ServiceBlueprintVisual, TechGlyph } from './ProjectArtwork';
import { RevealItem, RevealSection, RevealStaggerGroup } from './RevealSection';
import { SectionSeparator } from './SectionSeparator';

const SERVICE_INDEX_TO_OPTION_VALUE: Record<string, string> = {
  '01': 'Web Development',
  '02': 'UI/UX Design',
  '03': 'Landing Page',
  '04': 'Website Bisnis',
  '05': 'Website Klinik/Medis',
  '06': 'Responsive Design',
};

interface AboutServicesTechProps {
  onSelectServiceInquiry?: (serviceValue: string) => void;
  onOpenIntroVideo?: () => void;
}

export function AboutServicesTech({
  onSelectServiceInquiry,
  onOpenIntroVideo,
}: AboutServicesTechProps) {
  const { lang } = useLanguage();
  const content = getPortfolioContent(lang);

  const [activeSkill, setActiveSkill] = useState<string>(SKILLS[0].name);
  const [activeServiceIdx, setActiveServiceIdx] = useState<number>(0);

  const selectedService = content.services[activeServiceIdx];

  return (
    <>
      {/* 01. About Me */}
      <section id="about" className="py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <RevealSection className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
              <p className="font-mono-tabular text-xs font-medium tracking-wide text-[var(--accent-primary)]">
                {content.aboutSection.eyebrow}
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[var(--text-primary)] text-balance">
                {content.about.title}
              </h2>
              <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                {content.about.subtitle}
              </p>

              {onOpenIntroVideo && (
                <button
                  type="button"
                  onClick={onOpenIntroVideo}
                  className="group w-full text-left rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-elevated)] overflow-hidden hover:border-[var(--accent-primary)] transition-colors duration-200 cursor-pointer"
                >
                  <div className="relative aspect-video bg-[#07080B] overflow-hidden">
                    <img
                      src="/intro-poster.jpg"
                      alt={content.aboutSection.videoTitle}
                      loading="lazy"
                      className="w-full h-full object-cover opacity-90 group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex items-center justify-center">
                      <span className="w-14 h-14 rounded-full bg-[var(--accent-primary)] text-white flex items-center justify-center shadow-xl shadow-blue-500/30 group-hover:scale-105 transition-transform duration-200">
                        <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                  <div className="px-4 py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[var(--text-primary)] truncate">
                        {content.aboutSection.videoTitle}
                      </div>
                      <div className="text-xs text-[var(--text-muted)] truncate">
                        {content.aboutSection.videoSubtitle}
                      </div>
                    </div>
                    <span className="font-mono-tabular text-xs font-semibold text-[var(--accent-primary)] shrink-0">
                      HD · 00:31
                    </span>
                  </div>
                </button>
              )}
            </RevealSection>

            <RevealSection delay={0.08} className="lg:col-span-7 space-y-10">
              <div className="space-y-5 text-[var(--text-secondary)] text-base md:text-[17px] leading-relaxed max-w-[65ch]">
                {content.about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Interactive Skill Matrix */}
              <div className="pt-8 border-t border-[var(--border-hairline)] space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    {content.aboutSection.competencies}
                  </h3>
                  <span className="text-xs text-[var(--text-muted)]">
                    {content.aboutSection.competenciesHint}
                  </span>
                </div>

                <RevealStaggerGroup staggerDelay={0.07} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SKILLS.map((skill) => {
                    const isSelected = activeSkill === skill.name;
                    return (
                      <RevealItem key={skill.name}>
                        <button
                          type="button"
                          onClick={() => setActiveSkill(skill.name)}
                          onMouseEnter={() => setActiveSkill(skill.name)}
                          className={`w-full text-left p-4 rounded-xl border transition-all duration-150 cursor-pointer ${
                            isSelected
                              ? 'border-[var(--accent-primary)] bg-[var(--surface-elevated)]'
                              : 'border-[var(--border-hairline)] bg-[var(--surface-elevated)]/60 hover:border-[var(--text-muted)]'
                          }`}
                        >
                          <div className="flex items-center justify-between text-sm mb-2.5">
                            <span className="font-semibold text-[var(--text-primary)]">{skill.name}</span>
                            <span className="font-mono-tabular text-xs font-medium text-[var(--accent-primary)]">
                              {skill.level}%
                            </span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-[var(--surface-subtle)] overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true, amount: 0.2 }}
                              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                              className="h-full rounded-full bg-[var(--accent-primary)]"
                            />
                          </div>
                        </button>
                      </RevealItem>
                    );
                  })}
                </RevealStaggerGroup>

                <div className="p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)]/60 text-sm text-[var(--text-secondary)]">
                  <span className="font-semibold text-[var(--text-primary)]">{activeSkill}: </span>
                  {content.skillNotes[activeSkill]}
                </div>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      <SectionSeparator variant="neutral" />

      {/* 02. Services — Interactive Blueprint Stage */}
      <section
        id="services"
        className="py-20 md:py-28 bg-[var(--surface-elevated)]"
      >
        <div className="max-w-[1200px] mx-auto px-6">
          <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3 max-w-2xl">
              <p className="font-mono-tabular text-xs font-medium tracking-wide text-[var(--accent-primary)]">
                {content.servicesSection.eyebrow}
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[var(--text-primary)] text-balance">
                {content.servicesSection.heading}
              </h2>
            </div>
            <p className="text-sm md:text-base text-[var(--text-secondary)] max-w-md">
              {content.servicesSection.subtitle}
            </p>
          </RevealSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left column: Interactive Service Index */}
            <RevealStaggerGroup
              staggerDelay={0.06}
              className="lg:col-span-6 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]"
            >
              {content.services.map((service, idx) => {
                const isActive = idx === activeServiceIdx;
                return (
                  <RevealItem key={service.index}>
                    <button
                      type="button"
                      onClick={() => setActiveServiceIdx(idx)}
                      onMouseEnter={() => setActiveServiceIdx(idx)}
                      className="w-full text-left py-4 sm:py-5 px-3 flex items-center justify-between gap-4 transition-colors duration-150 cursor-pointer group"
                    >
                      <div className="flex items-baseline gap-4 min-w-0">
                        <span
                          className={`font-mono-tabular text-xs shrink-0 transition-colors ${
                            isActive ? 'text-[var(--accent-primary)] font-semibold' : 'text-[var(--text-muted)]'
                          }`}
                        >
                          {service.index}
                        </span>
                        <div className="min-w-0">
                          <div
                            className={`font-display text-lg sm:text-xl font-bold transition-colors ${
                              isActive
                                ? 'text-[var(--text-primary)]'
                                : 'text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]'
                            }`}
                          >
                            {service.title}
                          </div>
                          <div className="text-xs text-[var(--text-muted)] mt-0.5">
                            {service.specialty}
                          </div>
                        </div>
                      </div>

                      <ArrowRight
                        className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                          isActive
                            ? 'text-[var(--accent-primary)] translate-x-0.5'
                            : 'text-[var(--text-muted)] opacity-40 group-hover:opacity-100'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </RevealItem>
                );
              })}
            </RevealStaggerGroup>

            {/* Right column: Interactive Service Blueprint Stage */}
            <RevealSection delay={0.12} className="lg:col-span-6 lg:sticky lg:top-24">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${lang}-${selectedService.index}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-canvas)] p-6 sm:p-8 space-y-6"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono-tabular text-xs font-medium text-[var(--accent-primary)]">
                      {selectedService.index} · {selectedService.specialty}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                      {selectedService.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                      {selectedService.description}
                    </p>
                  </div>

                  <ServiceBlueprintVisual index={selectedService.index} />

                  <div className="pt-2">
                    <a
                      href="#contact"
                      onClick={() =>
                        onSelectServiceInquiry?.(
                          SERVICE_INDEX_TO_OPTION_VALUE[selectedService.index] || ''
                        )
                      }
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] transition-colors duration-150"
                    >
                      {content.servicesSection.consultCta} {selectedService.title}
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </RevealSection>
          </div>
        </div>
      </section>

      <SectionSeparator variant="neutral" />

      {/* 03. Tech Stack */}
      <section id="techstack" className="py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-2">
              <p className="font-mono-tabular text-xs font-medium tracking-wide text-[var(--accent-primary)]">
                {content.techSection.eyebrow}
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
                {content.techSection.heading}
              </h2>
            </div>
            <p className="text-sm md:text-base text-[var(--text-secondary)] max-w-md">
              {content.techSection.subtitle}
            </p>
          </RevealSection>

          <RevealStaggerGroup
            staggerDelay={0.05}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3"
          >
            {content.techStack.map((tech) => (
              <RevealItem key={tech.name}>
                <div className="h-full group p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-elevated)] hover:border-[var(--accent-primary)] transition-colors duration-150 flex flex-col justify-between gap-4">
                  <div className="transition-transform duration-200 group-hover:scale-105 origin-left">
                    <TechGlyph name={tech.name} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[var(--text-primary)]">{tech.name}</div>
                    <div className="text-xs text-[var(--text-muted)] mt-0.5">{tech.role}</div>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealStaggerGroup>
        </div>
      </section>
    </>
  );
}
