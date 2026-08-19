'use client';

import React from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import { Button } from '@/components/ui/Button';

/** Human-readable error boundary — never shows raw stack traces to citizens. */
export default function Error({ reset }: { error: Error; reset: () => void }) {
  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-xl text-center py-10">
      <p className="text-5xl" aria-hidden>😕</p>
      <h1 className="mt-4 text-2xl font-bold">{t('common.error.title')}</h1>
      <p className="text-muted mt-2">{t('common.error.body')}</p>
      <div className="mt-6 flex justify-center gap-3">
        <Button size="md" onClick={reset}>{t('common.error.retry')}</Button>
        <Button size="md" variant="secondary" href="/">{t('nav.home')}</Button>
      </div>
    </div>
  );
}
