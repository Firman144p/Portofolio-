import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { getPortfolioContent, SERVICE_OPTIONS, SITE_IDENTITY } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { RevealItem, RevealSection, RevealStaggerGroup } from './RevealSection';
import { SectionSeparator } from './SectionSeparator';

interface TestimonialsContactFooterProps {
  preselectedService?: string;
}

export function TestimonialsContactFooter({ preselectedService }: TestimonialsContactFooterProps) {
  const { lang } = useLanguage();
  const content = getPortfolioContent(lang);

  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [nama, setNama] = useState('');
  const [email, setEmail] = useState('');
  const [layanan, setLayanan] = useState('');
  const [pesan, setPesan] = useState('');
  const [errorType, setErrorType] = useState<'' | 'required' | 'email'>('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService && SERVICE_OPTIONS.includes(preselectedService)) {
      setLayanan(preselectedService);
    }
  }, [preselectedService]);

  const safeIndex = activeTestimonial < content.testimonials.length ? activeTestimonial : 0;
  const currentTestimonial = content.testimonials[safeIndex];
  const hasMultipleTestimonials = content.testimonials.length > 1;
  const selectedServiceLabel =
    content.serviceOptions.find((opt) => opt.value === layanan)?.label ||
    content.contactSection.waServiceNone;

  const errorMsg =
    errorType === 'required'
      ? content.contactSection.errorRequired
      : errorType === 'email'
        ? content.contactSection.errorEmail
        : '';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanNama = nama.trim();
    const cleanEmail = email.trim();
    const cleanPesan = pesan.trim();

    if (!cleanNama || !cleanEmail || !cleanPesan) {
      setErrorType('required');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      setErrorType('email');
      return;
    }

    setErrorType('');
    const teks = encodeURIComponent(
      `🌐 *${content.contactSection.waHeading}*\n\n` +
        `👤 *${content.contactSection.waName}:* ` +
        cleanNama +
        '\n' +
        `📧 *${content.contactSection.waEmail}:* ` +
        cleanEmail +
        '\n' +
        `🛠️ *${content.contactSection.waService}:* ` +
        selectedServiceLabel +
        '\n\n' +
        `💬 *${content.contactSection.waMessage}:*\n` +
        cleanPesan
    );

    const waUrl = `${SITE_IDENTITY.whatsappUrl}?text=${teks}`;
    setSubmittedUrl(waUrl);

    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      {/* 05. Testimonials — Editorial Spotlight */}
      <section id="testimonials" className="py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-6">
          <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3">
              <p className="font-mono-tabular text-xs font-medium tracking-wide text-[var(--accent-primary)]">
                {content.testimonialsSection.eyebrow}
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[var(--text-primary)] text-balance">
                {content.testimonialsSection.heading}
              </h2>
            </div>
            <p className="text-sm md:text-base text-[var(--text-secondary)]">
              {content.testimonialsSection.subtitle}
            </p>
          </RevealSection>

          <div className={hasMultipleTestimonials ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch' : ''}>
            {/* Left / Full Spotlight Quote Stage */}
            <RevealSection
              delay={0.05}
              className={`${hasMultipleTestimonials ? 'lg:col-span-7' : ''} rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-elevated)] p-7 sm:p-10 md:p-12 flex flex-col justify-between gap-8`}
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-xs">
                  <span className="text-amber-500 tracking-widest" aria-label={content.testimonialsSection.ratingAria}>
                    ★★★★★
                  </span>
                  <span className="font-mono-tabular text-[var(--text-muted)]">5.0 / 5.0</span>
                </div>

                {hasMultipleTestimonials && (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label={content.testimonialsSection.prevAria}
                      onClick={() =>
                        setActiveTestimonial(
                          (prev) => (prev - 1 + content.testimonials.length) % content.testimonials.length
                        )
                      }
                      className="w-8 h-8 rounded-lg border border-[var(--border-hairline)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label={content.testimonialsSection.nextAria}
                      onClick={() =>
                        setActiveTestimonial((prev) => (prev + 1) % content.testimonials.length)
                      }
                      className="w-8 h-8 rounded-lg border border-[var(--border-hairline)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              {currentTestimonial && (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${lang}-${currentTestimonial.name}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-8"
                  >
                    <p className="font-display font-semibold text-xl sm:text-2xl md:text-[26px] tracking-tight text-[var(--text-primary)] leading-snug">
                      {currentTestimonial.quote}
                    </p>

                    <div className="pt-6 border-t border-[var(--border-hairline)] flex items-center gap-4">
                      <div className="w-11 h-11 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-primary)]/30 flex items-center justify-center font-mono-tabular text-xs font-semibold text-[var(--accent-primary)] shrink-0">
                        {currentTestimonial.initials}
                      </div>
                      <div>
                        <div className="text-base font-semibold text-[var(--text-primary)]">
                          {currentTestimonial.name}
                        </div>
                        <div className="text-xs text-[var(--text-muted)]">{currentTestimonial.role}</div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              )}
            </RevealSection>

            {/* Right Client Selector Roster (only when multiple testimonials exist) */}
            {hasMultipleTestimonials && (
              <RevealStaggerGroup
                staggerDelay={0.07}
                delayChildren={0.08}
                className="lg:col-span-5 flex flex-col justify-between gap-3"
              >
                {content.testimonials.map((item, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <RevealItem key={item.name}>
                      <button
                        type="button"
                        onClick={() => setActiveTestimonial(idx)}
                        className={`w-full text-left p-4 rounded-xl border transition-all duration-150 flex items-center justify-between gap-4 cursor-pointer ${
                          isActive
                            ? 'border-[var(--accent-primary)] bg-[var(--surface-elevated)]'
                            : 'border-[var(--border-hairline)] bg-[var(--surface-elevated)]/50 hover:border-[var(--text-muted)]'
                        }`}
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div
                            className={`w-10 h-10 rounded-full border flex items-center justify-center font-mono-tabular text-xs font-semibold shrink-0 transition-colors ${
                              isActive
                                ? 'bg-[var(--accent-primary)] text-white border-transparent'
                                : 'bg-[var(--surface-subtle)] text-[var(--text-primary)] border-[var(--border-hairline)]'
                            }`}
                          >
                            {item.initials}
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-[var(--text-primary)] truncate">
                              {item.name}
                            </div>
                            <div className="text-xs text-[var(--text-muted)] truncate">{item.role}</div>
                          </div>
                        </div>

                        <span className="font-mono-tabular text-xs text-[var(--text-muted)] shrink-0">
                          0{idx + 1}
                        </span>
                      </button>
                    </RevealItem>
                  );
                })}
              </RevealStaggerGroup>
            )}
          </div>
        </div>
      </section>

      <SectionSeparator variant="accent" />

      {/* 06. Contact */}
      <section
        id="contact"
        className="py-20 md:py-28 bg-[var(--surface-elevated)]"
      >
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Contact Info */}
            <RevealSection className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <p className="font-mono-tabular text-xs font-medium tracking-wide text-[var(--accent-primary)]">
                  {content.contactSection.eyebrow}
                </p>
                <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[var(--text-primary)] text-balance">
                  {content.contactSection.heading}
                </h2>
                <p className="text-sm md:text-base text-[var(--text-secondary)]">
                  {content.contactSection.subtitle}
                </p>
              </div>

              <RevealStaggerGroup staggerDelay={0.07} className="space-y-3">
                <RevealItem>
                  <a
                    href={`mailto:${SITE_IDENTITY.email}`}
                    className="p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-canvas)] flex items-center gap-4 hover:border-[var(--accent-primary)] transition-colors duration-150"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[var(--surface-subtle)] flex items-center justify-center text-[var(--accent-primary)] shrink-0">
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-[var(--text-muted)]">Email</div>
                      <div className="text-sm font-medium text-[var(--text-primary)] truncate">
                        {SITE_IDENTITY.email}
                      </div>
                    </div>
                  </a>
                </RevealItem>

                <RevealItem>
                  <a
                    href={SITE_IDENTITY.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-canvas)] flex items-center gap-4 hover:border-[var(--accent-primary)] transition-colors duration-150"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[var(--surface-subtle)] flex items-center justify-center text-[var(--accent-primary)] shrink-0">
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-[var(--text-muted)]">WhatsApp</div>
                      <div className="text-sm font-medium text-[var(--text-primary)] truncate font-mono-tabular">
                        {SITE_IDENTITY.whatsappNumber}
                      </div>
                    </div>
                  </a>
                </RevealItem>

                <RevealItem>
                  <a
                    href={SITE_IDENTITY.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-canvas)] flex items-center gap-4 hover:border-[var(--accent-primary)] transition-colors duration-150"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[var(--surface-subtle)] flex items-center justify-center text-[var(--accent-primary)] shrink-0">
                      <svg
                        viewBox="0 0 24 24"
                        className="w-4 h-4 fill-none stroke-current"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <rect x="2" y="2" width="20" height="20" rx="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs text-[var(--text-muted)]">Instagram</div>
                      <div className="text-sm font-medium text-[var(--text-primary)]">
                        {SITE_IDENTITY.instagramHandle}
                      </div>
                    </div>
                  </a>
                </RevealItem>

                <RevealItem>
                  <div className="p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-canvas)] flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[var(--surface-subtle)] flex items-center justify-center text-[var(--accent-primary)] shrink-0">
                      <MapPin className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-xs text-[var(--text-muted)]">
                        {content.contactSection.locationLabel}
                      </div>
                      <div className="text-sm font-medium text-[var(--text-primary)]">
                        {content.contactSection.locationValue}
                      </div>
                    </div>
                  </div>
                </RevealItem>
              </RevealStaggerGroup>
            </RevealSection>

            {/* Contact Form */}
            <RevealSection delay={0.08} className="lg:col-span-7">
              {submittedUrl ? (
                <div className="p-8 md:p-10 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-canvas)] text-center space-y-5">
                  <div className="w-12 h-12 rounded-full bg-[var(--accent-soft)] text-[var(--accent-primary)] mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                      {content.contactSection.successTitle}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)]">
                      {content.contactSection.successSubtitle}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)]"
                    >
                      {content.contactSection.openWhatsapp}
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedUrl(null);
                        setNama('');
                        setEmail('');
                        setLayanan('');
                        setPesan('');
                      }}
                      className="px-4 py-2.5 rounded-lg text-sm font-medium border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      {content.contactSection.sendAnother}
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="p-6 md:p-8 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-canvas)] space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="inputNama" className="block text-xs font-medium text-[var(--text-secondary)]">
                        {content.contactSection.nameLabel}
                      </label>
                      <input
                        id="inputNama"
                        type="text"
                        required
                        maxLength={100}
                        autoComplete="name"
                        value={nama}
                        onChange={(e) => setNama(e.target.value)}
                        placeholder={content.contactSection.namePlaceholder}
                        className="w-full h-11 px-3.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-2 focus:outline-[var(--accent-primary)]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="inputEmail" className="block text-xs font-medium text-[var(--text-secondary)]">
                        {content.contactSection.emailLabel}
                      </label>
                      <input
                        id="inputEmail"
                        type="email"
                        required
                        maxLength={120}
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={content.contactSection.emailPlaceholder}
                        className="w-full h-11 px-3.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-2 focus:outline-[var(--accent-primary)]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="inputLayanan" className="block text-xs font-medium text-[var(--text-secondary)]">
                      {content.contactSection.serviceLabel}
                    </label>
                    <select
                      id="inputLayanan"
                      value={layanan}
                      onChange={(e) => setLayanan(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-sm text-[var(--text-primary)] focus:outline-2 focus:outline-[var(--accent-primary)]"
                    >
                      <option value="">{content.contactSection.servicePlaceholder}</option>
                      {content.serviceOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="inputPesan" className="block text-xs font-medium text-[var(--text-secondary)]">
                      {content.contactSection.messageLabel}
                    </label>
                    <textarea
                      id="inputPesan"
                      rows={4}
                      required
                      maxLength={1000}
                      value={pesan}
                      onChange={(e) => setPesan(e.target.value)}
                      placeholder={content.contactSection.messagePlaceholder}
                      className="w-full p-3.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-2 focus:outline-[var(--accent-primary)] resize-y"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-xs font-medium text-red-500">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] transition-colors duration-150 cursor-pointer"
                    >
                      {content.contactSection.submitBtn}
                      <Send className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <span className="text-xs text-[var(--text-muted)]">
                      {content.contactSection.directWhatsappNote}
                    </span>
                  </div>
                </form>
              )}
            </RevealSection>
          </div>
        </div>
      </section>

      <SectionSeparator variant="neutral" />

      {/* Footer */}
      <footer className="py-10 bg-[var(--surface-canvas)]">
        <RevealSection yOffset={12}>
          <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <span className="inline-flex items-center gap-2.5 font-display font-bold text-base text-[var(--text-primary)]">
              <img
                src="/logo.png"
                alt=""
                width={28}
                height={28}
                className="w-7 h-7 object-contain shrink-0 drop-shadow-[0_1px_2px_rgba(9,9,11,0.35)] dark:drop-shadow-none"
                aria-hidden="true"
              />
              <span>
                {SITE_IDENTITY.brand}
                <span className="text-[var(--accent-primary)]">.</span>
              </span>
            </span>
            <span className="hidden sm:inline text-[var(--text-muted)]" aria-hidden="true">
              ·
            </span>
            <span className="text-xs text-[var(--text-muted)]">{content.misc.copyright}</span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={SITE_IDENTITY.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Firman Pratama"
              className="px-3 py-1.5 rounded-lg border border-[var(--border-hairline)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--text-muted)] transition-colors"
            >
              Instagram
            </a>
            <a
              href={SITE_IDENTITY.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Firman Pratama"
              className="px-3 py-1.5 rounded-lg border border-[var(--border-hairline)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--text-muted)] transition-colors"
            >
              GitHub
            </a>
            <a
              href={SITE_IDENTITY.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Firman Pratama"
              className="px-3 py-1.5 rounded-lg border border-[var(--border-hairline)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--text-muted)] transition-colors"
            >
              LinkedIn
            </a>
          </div>
          </div>
        </RevealSection>
      </footer>
    </>
  );
}
