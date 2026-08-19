'use client';

import React from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import { Card } from '@/components/ui/Card';

export default function AboutPage() {
  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-3xl font-bold">{t('about.title')}</h1>
      <p className="mt-4 text-lg">{t('about.body')}</p>

      <Card className="mt-6 border-2 border-amber-300 bg-amber-50">
        <p className="font-semibold text-amber-900">{t('about.notOfficial')}</p>
      </Card>

      <Card className="mt-4">
        <p>{t('about.free')}</p>
      </Card>

      <Card className="mt-4">
        <h2 className="text-xl font-bold">{t('about.contact')}</h2>
        <p className="text-muted mt-2">
          This is a reference build. Operators should replace this with a real
          contact channel before going live.
        </p>
      </Card>
    </div>
  );
}
