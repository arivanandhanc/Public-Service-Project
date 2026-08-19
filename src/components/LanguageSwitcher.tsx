'use client';

import React, { useRef, useState, useEffect } from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import { LOCALES } from '@/i18n/config';
import { cn } from '@/lib/cn';

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = LOCALES.find((l) => l.code === locale) ?? LOCALES[0];

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('lang.choose')}
        className="inline-flex items-center gap-2 min-h-[48px] px-4 rounded-xl2 border-2 border-brand-200 bg-white text-brand-800 font-semibold hover:bg-brand-50"
      >
        <span aria-hidden>🌐</span>
        <span>{current.nativeName}</span>
        <span aria-hidden className="text-sm">▾</span>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t('lang.choose')}
          className="absolute right-0 z-40 mt-2 max-h-80 w-56 overflow-auto surface rounded-xl2 p-2 shadow-lg"
        >
          {LOCALES.map((l) => (
            <li key={l.code} role="none">
              <button
                role="option"
                aria-selected={l.code === locale}
                lang={l.code}
                onClick={() => {
                  setLocale(l.code);
                  setOpen(false);
                }}
                className={cn(
                  'flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-lg hover:bg-brand-50',
                  l.code === locale && 'bg-brand-50 font-semibold',
                )}
              >
                <span>
                  {l.nativeName}
                  <span className="text-muted text-sm ml-2">{l.englishName}</span>
                </span>
                {!l.ready && <span className="text-xs text-muted">EN</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
