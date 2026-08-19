'use client';

import React from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import { Button } from '@/components/ui/Button';
import { EMERGENCY_NUMBERS } from '@/config/officialLinks';

/** Shown when the description looks like an emergency. Safety-first. */
export function EmergencyNotice({ onContinue }: { onContinue: () => void }) {
  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-xl rounded-xl2 border-2 border-red-400 bg-red-50 p-6 text-red-900">
      <h2 className="text-2xl font-bold">⚠️ {t('emergency.title')}</h2>
      <p className="mt-3 text-lg">{t('emergency.body')}</p>
      <ul className="mt-4 grid gap-2">
        {EMERGENCY_NUMBERS.map((e) => (
          <li key={e.number}>
            <a
              href={`tel:${e.number}`}
              className="flex items-center justify-between rounded-lg bg-white px-4 py-3 text-lg font-semibold hover:bg-red-100"
            >
              <span>{t(e.key)}</span>
              <span aria-hidden>📞</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm">{t('emergency.disclaimer')}</p>
      <div className="mt-5">
        <Button variant="secondary" size="md" onClick={onContinue}>
          {t('emergency.continue')}
        </Button>
      </div>
    </div>
  );
}
