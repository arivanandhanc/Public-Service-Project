'use client';

import React from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { useI18n } from '@/i18n/I18nProvider';

export function AppShell({ children }: { children: React.ReactNode }) {
  const { t } = useI18n();
  return (
    <>
      <a href="#main" className="skip-link">
        {t('nav.skipToContent')}
      </a>
      <Header />
      <main id="main" className="mx-auto w-full max-w-content px-4 py-8">
        {children}
      </main>
      <Footer />
    </>
  );
}
