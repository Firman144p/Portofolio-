import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { getPortfolioContent } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { lang } = useLanguage();
  const content = getPortfolioContent(lang);

  useEffect(() => {
    const checkScrollPastHero = () => {
      const heroEl = document.getElementById('home');
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        // Visible once the bottom of the hero section scrolls above the header
        setVisible(rect.bottom <= 80);
      } else {
        setVisible(window.scrollY > 520);
      }
    };

    checkScrollPastHero();
    window.addEventListener('scroll', checkScrollPastHero, { passive: true });
    window.addEventListener('resize', checkScrollPastHero, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkScrollPastHero);
      window.removeEventListener('resize', checkScrollPastHero);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label={content.misc.backToTopAria}
          title={content.misc.backToTopTitle}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.94 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-5 right-5 z-30 w-10 h-10 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-elevated)]/90 backdrop-blur-md text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] shadow-lg shadow-black/5 dark:shadow-black/30 flex items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
        >
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
