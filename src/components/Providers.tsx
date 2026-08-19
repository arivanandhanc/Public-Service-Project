'use client';

import React from 'react';
import { I18nProvider } from '@/i18n/I18nProvider';
import { A11yProvider } from '@/accessibility/A11yProvider';

/** Client-side context providers, mounted once at the root. */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <A11yProvider>
      <I18nProvider>{children}</I18nProvider>
    </A11yProvider>
  );
}
