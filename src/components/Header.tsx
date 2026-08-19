'use client';

import React from 'react';
import Link from 'next/link';
import { useI18n } from '@/i18n/I18nProvider';
import { LanguageSwitcher } from './LanguageSwitcher';
import { AccessibilityMenu } from './AccessibilityMenu';

export function Header() {
  const { t } = useI18n();
  return (
    <header className="surface border-x-0 border-t-0 sticky top-0 z-30 backdrop-blur">
      <div className="mx-auto flex max-w-content items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2" aria-label={t('app.name')}>
          <span aria-hidden className="text-2xl">🪷</span>
          <span className="flex flex-col leading-tight">
            <span className="text-xl font-extrabold text-brand-800">{t('app.name')}</span>
            <span className="text-xs text-muted">{t('footer.independent')}</span>
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <AccessibilityMenu />
        </div>
      </div>
    </header>
  );
}
