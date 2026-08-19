'use client';

import React from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-xl text-center py-10">
      <p className="text-5xl" aria-hidden>🔎</p>
      <h1 className="mt-4 text-2xl font-bold">404</h1>
      <p className="text-muted mt-2">{t('home.hero.subtitle')}</p>
      <div className="mt-6 flex justify-center gap-3">
        <Button size="md" href="/">{t('nav.home')}</Button>
        <Button size="md" variant="secondary" href="/form">{t('home.cta.type')}</Button>
      </div>
    </div>
  );
}
