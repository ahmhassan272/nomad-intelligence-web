'use client';

import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { translations } from '@/translations';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('hu');
  const [theme, setTheme] = useState('dark');

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === 'hu' ? 'en' : 'hu'));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  /* Sync the data-theme attribute on <html> for CSS variable switching */
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const t = translations[lang];

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, theme, toggleTheme, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
