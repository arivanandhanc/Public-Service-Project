'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useA11y } from '@/accessibility/A11yProvider';
import { useI18n } from '@/i18n/I18nProvider';
import { cn } from '@/lib/cn';

function Toggle({
  label,
  on,
  onChange,
}: {
  label: string;
  on: boolean;
  onChange: () => void;
}) {
  const { t } = useI18n();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={onChange}
      className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-lg hover:bg-brand-50"
    >
      <span>{label}</span>
      <span
        aria-hidden
        className={cn(
          'ml-3 inline-flex h-7 w-12 items-center rounded-full px-1 transition-colors',
          on ? 'bg-brand-600' : 'bg-slate-300',
        )}
      >
        <span
          className={cn(
            'h-5 w-5 rounded-full bg-white transition-transform',
            on && 'translate-x-5',
          )}
        />
      </span>
      <span className="sr-only">{on ? t('a11y.on') : t('a11y.off')}</span>
    </button>
  );
}

export function AccessibilityMenu() {
  const a11y = useA11y();
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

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
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={t('a11y.title')}
        className="inline-flex items-center gap-2 min-h-[48px] px-4 rounded-xl2 border-2 border-brand-200 bg-white text-brand-800 font-semibold hover:bg-brand-50"
      >
        <span aria-hidden>♿</span>
        <span className="hidden sm:inline">{t('a11y.title')}</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={t('a11y.title')}
          className="absolute right-0 z-40 mt-2 w-72 surface rounded-xl2 p-2 shadow-lg"
        >
          <div className="flex items-center justify-between px-3 py-2">
            <span className="font-semibold">{t('a11y.title')}</span>
          </div>

          <div className="flex items-center gap-2 px-3 py-2">
            <button
              type="button"
              onClick={a11y.decreaseFont}
              aria-label={t('a11y.smallerText')}
              className="h-11 flex-1 rounded-lg border-2 border-brand-200 text-base font-bold hover:bg-brand-50"
            >
              A−
            </button>
            <button
              type="button"
              onClick={a11y.increaseFont}
              aria-label={t('a11y.largerText')}
              className="h-11 flex-1 rounded-lg border-2 border-brand-200 text-xl font-bold hover:bg-brand-50"
            >
              A+
            </button>
          </div>

          <Toggle label={t('a11y.highContrast')} on={a11y.highContrast} onChange={a11y.toggleContrast} />
          <Toggle label={t('a11y.reduceMotion')} on={a11y.reduceMotion} onChange={a11y.toggleMotion} />
          <Toggle label={t('a11y.simpleMode')} on={a11y.simpleMode} onChange={a11y.toggleSimpleMode} />

          <button
            type="button"
            onClick={a11y.reset}
            className="mt-1 w-full rounded-lg px-3 py-3 text-left text-base text-muted hover:bg-brand-50"
          >
            {t('a11y.reset')}
          </button>
        </div>
      )}
    </div>
  );
}
