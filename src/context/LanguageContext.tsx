import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type Language = 'id' | 'en';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function readStoredLanguage(): Language {
  try {
    const saved = window.localStorage.getItem('lang');
    if (saved === 'en' || saved === 'id') {
      return saved;
    }
    return 'id';
  } catch {
    return 'id';
  }
}

function writeStoredLanguage(lang: Language): void {
  try {
    window.localStorage.setItem('lang', lang);
  } catch {
    // Ignore storage errors in strict privacy browsers or restricted iframes
  }
}

const META_DESCRIPTIONS: Record<Language, string> = {
  id: 'Menciptakan website yang tidak hanya indah, tapi juga fungsional dan berperforma tinggi. Solusi digital terbaik untuk bisnis kamu.',
  en: 'Building websites that are not only visually compelling, but also functional and high-performing. Smart digital solutions for your business.',
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(readStoredLanguage);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'id' ? 'en' : 'id'));
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    writeStoredLanguage(lang);

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute('content', META_DESCRIPTIONS[lang]);
    }
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
