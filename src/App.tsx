/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { HeroSection } from './components/HeroSection';
import { AboutServicesTech } from './components/AboutServicesTech';
import { PortfolioSection } from './components/PortfolioSection';
import { TestimonialsContactFooter } from './components/TestimonialsContactFooter';
import { SectionSeparator } from './components/SectionSeparator';
import { SocialSidebar } from './components/SocialSidebar';
import { BackToTopButton } from './components/BackToTopButton';
import { IntroCurtain } from './components/IntroCurtain';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LanguageProvider } from './context/LanguageContext';

function readStoredTheme(): boolean {
  try {
    const saved = window.localStorage.getItem('theme');
    return saved !== 'light';
  } catch {
    return true;
  }
}

function writeStoredTheme(isDark: boolean): void {
  try {
    window.localStorage.setItem('theme', isDark ? 'dark' : 'light');
  } catch {
    // Ignore storage errors in strict privacy browsers or restricted iframes
  }
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(readStoredTheme);
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);
  const [preselectedService, setPreselectedService] = useState<string>('');
  const [introRevealed, setIntroRevealed] = useState<boolean>(false);
  const [introComplete, setIntroComplete] = useState<boolean>(false);

  const handleRevealStart = useCallback(() => {
    setIntroRevealed(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    writeStoredTheme(isDark);

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', isDark ? '#07080B' : '#F5F5F7');
    }
  }, [isDark]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProjectId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedProjectId !== null ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProjectId]);

  const handleOpenProjectById = (id: number) => {
    setSelectedProjectId(id);
  };

  return (
    <ErrorBoundary>
      <LanguageProvider>
        <div className="min-h-screen bg-[var(--surface-canvas)] text-[var(--text-primary)]">
          {!introComplete && (
            <IntroCurtain
              onRevealStart={handleRevealStart}
              onComplete={handleIntroComplete}
            />
          )}
          <ScrollProgressBar />
          <Navbar introRevealed={introRevealed} />
          <SocialSidebar />
          <main>
            <HeroSection
              isDark={isDark}
              onToggleTheme={() => setIsDark((prev) => !prev)}
              onOpenProject={handleOpenProjectById}
              introRevealed={introRevealed}
            />
            <SectionSeparator variant="accent" />
            <AboutServicesTech onSelectServiceInquiry={setPreselectedService} />
            <SectionSeparator variant="accent" />
            <PortfolioSection
              selectedProjectId={selectedProjectId}
              onSelectProjectId={setSelectedProjectId}
            />
            <SectionSeparator variant="accent" />
            <TestimonialsContactFooter preselectedService={preselectedService} />
          </main>
          <BackToTopButton />
        </div>
      </LanguageProvider>
    </ErrorBoundary>
  );
}
