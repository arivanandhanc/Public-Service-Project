import type { LocaleCode } from '@/types';

export interface LocaleMeta {
  code: LocaleCode;
  /** Native, self-referential name shown in the switcher. */
  nativeName: string;
  /** English name for accessibility/aria. */
  englishName: string;
  dir: 'ltr' | 'rtl';
  /** BCP-47 tag for speech recognition / synthesis. */
  speechTag: string;
  /** Whether a full UI dictionary currently exists (vs. falling back to English). */
  ready: boolean;
}

// Ordered list. `ready` marks languages with a bundled dictionary today; the
// architecture supports adding the rest by dropping in a dictionary file and
// flipping `ready` to true — no component changes required.
export const LOCALES: LocaleMeta[] = [
  { code: 'en', nativeName: 'English', englishName: 'English', dir: 'ltr', speechTag: 'en-IN', ready: true },
  { code: 'hi', nativeName: 'हिन्दी', englishName: 'Hindi', dir: 'ltr', speechTag: 'hi-IN', ready: true },
  { code: 'ta', nativeName: 'தமிழ்', englishName: 'Tamil', dir: 'ltr', speechTag: 'ta-IN', ready: true },
  { code: 'kn', nativeName: 'ಕನ್ನಡ', englishName: 'Kannada', dir: 'ltr', speechTag: 'kn-IN', ready: true },
  { code: 'te', nativeName: 'తెలుగు', englishName: 'Telugu', dir: 'ltr', speechTag: 'te-IN', ready: false },
  { code: 'ml', nativeName: 'മലയാളം', englishName: 'Malayalam', dir: 'ltr', speechTag: 'ml-IN', ready: false },
  { code: 'mr', nativeName: 'मराठी', englishName: 'Marathi', dir: 'ltr', speechTag: 'mr-IN', ready: false },
  { code: 'bn', nativeName: 'বাংলা', englishName: 'Bengali', dir: 'ltr', speechTag: 'bn-IN', ready: false },
  { code: 'gu', nativeName: 'ગુજરાતી', englishName: 'Gujarati', dir: 'ltr', speechTag: 'gu-IN', ready: false },
  { code: 'pa', nativeName: 'ਪੰਜਾਬੀ', englishName: 'Punjabi', dir: 'ltr', speechTag: 'pa-IN', ready: false },
  { code: 'or', nativeName: 'ଓଡ଼ିଆ', englishName: 'Odia', dir: 'ltr', speechTag: 'or-IN', ready: false },
  { code: 'as', nativeName: 'অসমীয়া', englishName: 'Assamese', dir: 'ltr', speechTag: 'as-IN', ready: false },
  { code: 'ur', nativeName: 'اردو', englishName: 'Urdu', dir: 'rtl', speechTag: 'ur-IN', ready: false },
];

export const DEFAULT_LOCALE: LocaleCode = 'en';
export const STORAGE_KEY_LOCALE = 'janseva.locale';

export function getLocaleMeta(code: LocaleCode): LocaleMeta {
  return LOCALES.find((l) => l.code === code) ?? LOCALES[0];
}

/** Map an Indian state (English name) to its dominant regional language. */
export const STATE_TO_LOCALE: Record<string, LocaleCode> = {
  'Tamil Nadu': 'ta',
  Karnataka: 'kn',
  Kerala: 'ml',
  Telangana: 'te',
  'Andhra Pradesh': 'te',
  Maharashtra: 'mr',
  'West Bengal': 'bn',
  Gujarat: 'gu',
  Punjab: 'pa',
  Odisha: 'or',
  Assam: 'as',
  // Hindi belt (subset) — many states default to Hindi.
  'Uttar Pradesh': 'hi',
  Bihar: 'hi',
  'Madhya Pradesh': 'hi',
  Rajasthan: 'hi',
  Delhi: 'hi',
  Haryana: 'hi',
  Jharkhand: 'hi',
  Chhattisgarh: 'hi',
  Uttarakhand: 'hi',
  'Himachal Pradesh': 'hi',
};
