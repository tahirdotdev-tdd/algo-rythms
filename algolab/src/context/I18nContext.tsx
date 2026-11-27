// i18n context — minimal but extensible
import React, { createContext, useContext, useState } from 'react';
import en from '../i18n/en.json';

type Locale = 'en';
type TranslationDict = typeof en;

interface I18nContextValue {
  locale: Locale;
  t:      (key: string) => string;
  setLocale: (locale: Locale) => void;
}

const dictionaries: Record<Locale, TranslationDict> = { en };

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>('en');

  function t(key: string): string {
    const dict: Record<string, string> = dictionaries[locale] as Record<string, string>;
    return dict[key] ?? key;
  }

  return (
    <I18nContext.Provider value={{ locale, t, setLocale }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
