'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { LocaleCode } from '@/types';
import { DEFAULT_LOCALE, STORAGE_KEY_LOCALE, getLocaleMeta } from './config';
import { EN, getDictionary } from './dictionaries';

type TranslateVars = Record<string, string | number>;

interface I18nContextValue {
  locale: LocaleCode;
  setLocale: (code: LocaleCode) => void;
  t: (key: string, vars?: TranslateVars) => string;
  dir: 'ltr' | 'rtl';
}

const I18nContext = createContext<I18nContextValue | null>(null);

function interpolate(template: string, vars?: TranslateVars): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (_, name) =>
    name in vars ? String(vars[name]) : `{${name}}`,
  );
}

export function I18nProvider({
  children,
  initialLocale = DEFAULT_LOCALE,
}: {
  children: React.ReactNode;
  initialLocale?: LocaleCode;
}) {
  const [locale, setLocaleState] = useState<LocaleCode>(initialLocale);

  // Restore the saved preference on first client render.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY_LOCALE) as LocaleCode | null;
      if (saved) setLocaleState(saved);
    } catch {
      /* localStorage unavailable — keep default */
    }
  }, []);

  // Keep <html lang/dir> in sync for screen readers and correct rendering.
  useEffect(() => {
    const meta = getLocaleMeta(locale);
    document.documentElement.lang = locale;
    document.documentElement.dir = meta.dir;
  }, [locale]);

  const setLocale = useCallback((code: LocaleCode) => {
    setLocaleState(code);
    try {
      window.localStorage.setItem(STORAGE_KEY_LOCALE, code);
    } catch {
      /* ignore persistence errors */
    }
  }, []);

  const t = useCallback(
    (key: string, vars?: TranslateVars) => {
      const dict = getDictionary(locale);
      const value = dict[key] ?? EN[key] ?? key;
      return interpolate(value, vars);
    },
    [locale],
  );

  const value = useMemo<I18nContextValue>(
    () => ({ locale, setLocale, t, dir: getLocaleMeta(locale).dir }),
    [locale, setLocale, t],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within an I18nProvider');
  return ctx;
}

/** Convenience hook returning just the translate function. */
export function useTranslation() {
  const { t, locale } = useI18n();
  return { t, locale };
}
