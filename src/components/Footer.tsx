'use client';

import React from 'react';
import Link from 'next/link';
import { useI18n } from '@/i18n/I18nProvider';
import { getLink } from '@/config/officialLinks';

export function Footer() {
  const { t } = useI18n();
  const cpgrams = getLink('cpgrams');

  return (
    <footer className="mt-16 border-t border-[var(--border)] bg-white">
      <div className="mx-auto max-w-content px-4 py-10">
        {/* Prominent independence disclaimer — trust design. */}
        <div className="rounded-xl2 border-2 border-amber-300 bg-amber-50 p-4 text-amber-900">
          <p className="font-bold">{t('footer.independent')}</p>
          <p className="mt-1">{t('footer.notOfficial')}</p>
        </div>

        <div className="mt-8 grid gap-8 sm:grid-cols-3">
          <div>
            <h3 className="font-bold text-brand-800">{t('app.name')}</h3>
            <p className="text-muted mt-2 text-sm">{t('about.body')}</p>
          </div>

          <nav aria-label="Footer">
            <ul className="space-y-2">
              <li><Link className="hover:underline" href="/learn">{t('footer.rights')}</Link></li>
              <li><Link className="hover:underline" href="/guide">{t('nav.guide')}</Link></li>
              <li><Link className="hover:underline" href="/privacy">{t('footer.privacy')}</Link></li>
              <li><Link className="hover:underline" href="/about">{t('footer.about')}</Link></li>
              <li><Link className="hover:underline" href="/track">{t('nav.track')}</Link></li>
            </ul>
          </nav>

          <div>
            <h3 className="font-bold text-brand-800">{t('footer.official')}</h3>
            <ul className="mt-2 space-y-2">
              {cpgrams && (
                <li>
                  <a
                    className="hover:underline text-brand-700"
                    href={cpgrams.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {cpgrams.name} ↗
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-[var(--border)] pt-6 text-sm text-muted">
          <p className="font-semibold">{t('footer.disclaimer')}</p>
          <p className="mt-1">{t('footer.disclaimerBody')}</p>
        </div>
      </div>
    </footer>
  );
}
