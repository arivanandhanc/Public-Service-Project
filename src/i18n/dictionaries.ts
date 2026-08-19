import type { LocaleCode } from '@/types';
import en from './locales/en.json';
import hi from './locales/hi.json';
import ta from './locales/ta.json';
import kn from './locales/kn.json';

export type Dictionary = Record<string, string>;

// Bundled dictionaries. English is the fallback for any missing key or locale,
// so a partially translated locale degrades gracefully instead of showing blanks.
const dictionaries: Partial<Record<LocaleCode, Dictionary>> = {
  en,
  hi,
  ta,
  kn,
};

export const EN: Dictionary = en;

export function getDictionary(locale: LocaleCode): Dictionary {
  return dictionaries[locale] ?? EN;
}

export function hasDictionary(locale: LocaleCode): boolean {
  return Boolean(dictionaries[locale]);
}
