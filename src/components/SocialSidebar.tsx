import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { getPortfolioContent, SITE_IDENTITY } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';

interface SocialItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const SOCIAL_ITEMS: SocialItem[] = [
  {
    label: 'LinkedIn',
    href: SITE_IDENTITY.linkedinUrl,
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-current" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    href: SITE_IDENTITY.githubUrl,
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-current" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.58 2 12.23C2 16.75 4.87 20.58 8.84 21.93C9.34 22.02 9.52 21.71 9.52 21.44C9.52 21.2 9.51 20.55 9.51 19.7C6.73 20.32 6.14 18.33 6.14 18.33C5.68 17.15 5.03 16.84 5.03 16.84C4.12 16.21 5.1 16.22 5.1 16.22C6.1 16.29 6.63 17.27 6.63 17.27C7.52 18.83 8.97 18.38 9.54 18.12C9.63 17.46 9.89 17.01 10.18 16.76C7.96 16.5 5.62 15.63 5.62 11.73C5.62 10.62 6.01 9.71 6.65 9C6.55 8.74 6.2 7.7 6.75 6.29C6.75 6.29 7.59 6.02 9.5 7.34C10.3 7.11 11.15 7 12 7C12.85 7 13.7 7.11 14.5 7.34C16.41 6.02 17.25 6.29 17.25 6.29C17.8 7.7 17.45 8.74 17.35 9C17.99 9.71 18.38 10.62 18.38 11.73C18.38 15.64 16.04 16.5 13.81 16.75C14.17 17.07 14.5 17.69 14.5 18.65C14.5 20.02 14.49 21.13 14.49 21.44C14.49 21.71 14.67 22.03 15.18 21.93C19.14 20.58 22 16.75 22 12.23C22 6.58 17.52 2 12 2Z" />
      </svg>
    ),
  },
  {
    label: 'Twitter / X',
    href: SITE_IDENTITY.twitterUrl,
    icon: (
      <svg viewBox="0 0 24 24" className="w-[17px] h-[17px] fill-current" aria-hidden="true">
        <path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: SITE_IDENTITY.instagramUrl,
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-[17px] h-[17px] fill-none stroke-current"
        strokeWidth="1.9"
        aria-hidden="true"
      >
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

export function SocialSidebar() {
  const prefersReducedMotion = useReducedMotion();
  const { lang } = useLanguage();
  const content = getPortfolioContent(lang);

  return (
    <motion.aside
      aria-label={content.misc.socialSidebarAria}
      initial={prefersReducedMotion ? false : { opacity: 0, x: -14 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="fixed left-3 2xl:left-6 top-1/2 -translate-y-1/2 z-30 hidden xl:flex flex-col items-center gap-3"
    >
      <div className="flex flex-col items-center gap-1.5 p-1.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-elevated)]/90 backdrop-blur-md shadow-lg shadow-black/5 dark:shadow-black/30">
        {SOCIAL_ITEMS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            title={item.label}
            className="group relative w-10 h-10 rounded-xl flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:bg-[var(--surface-subtle)] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[var(--accent-primary)]"
          >
            {item.icon}
            <span
              role="tooltip"
              className="pointer-events-none absolute left-full ml-3 px-2.5 py-1 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-[11px] font-medium text-[var(--text-primary)] whitespace-nowrap opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 shadow-md"
            >
              {item.label}
            </span>
          </a>
        ))}
      </div>

      {/* Subtle vertical architectural anchor line */}
      <div
        className="w-px h-12 opacity-60"
        style={{
          background: 'linear-gradient(180deg, var(--border-hairline) 0%, transparent 100%)',
        }}
        aria-hidden="true"
      />
    </motion.aside>
  );
}
