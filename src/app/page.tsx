'use client';

import React from 'react';
import Link from 'next/link';
import { useI18n } from '@/i18n/I18nProvider';
import { Button } from '@/components/ui/Button';
import { Card, SectionHeading } from '@/components/ui/Card';
import { CATEGORIES } from '@/config/categories';
import { LOCALES } from '@/i18n/config';
import { getLink } from '@/config/officialLinks';

function HeroCTA({
  href,
  icon,
  label,
  primary,
}: {
  href: string;
  icon: string;
  label: string;
  primary?: boolean;
}) {
  return (
    <Button href={href} size="xl" variant={primary ? 'primary' : 'secondary'} fullWidth>
      <span aria-hidden className="text-2xl">{icon}</span>
      <span>{label}</span>
    </Button>
  );
}

export default function HomePage() {
  const { t } = useI18n();
  const cpgrams = getLink('cpgrams');

  return (
    <div className="space-y-16">
      {/* HERO */}
      <section aria-labelledby="hero-title" className="text-center pt-4">
        <span className="inline-block rounded-full bg-brand-50 px-4 py-1.5 text-sm font-semibold text-brand-700">
          {t('home.independent.badge')}
        </span>
        <h1 id="hero-title" className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight text-brand-900">
          {t('home.hero.title')}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg sm:text-xl text-muted">
          {t('home.hero.subtitle')}
        </p>

        <div className="mx-auto mt-8 grid max-w-xl gap-4">
          <HeroCTA href="/speak" icon="🎙️" label={t('home.cta.speak')} primary />
          <HeroCTA href="/form" icon="📝" label={t('home.cta.type')} />
          <div className="grid gap-4 sm:grid-cols-2">
            <HeroCTA href="/track" icon="🔎" label={t('home.cta.track')} />
            <HeroCTA href="/guide" icon="❓" label={t('home.cta.dontKnow')} />
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section aria-labelledby="how-title">
        <SectionHeading id="how-title" title={t('home.how.title')} />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <Card key={n} as="li" className="relative">
              <span className="absolute -top-3 -left-2 flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-white font-bold">
                {n}
              </span>
              <h3 className="mt-2 text-lg font-bold">{t(`home.how.step${n}.title`)}</h3>
              <p className="text-muted mt-1">{t(`home.how.step${n}.body`)}</p>
            </Card>
          ))}
        </ol>
      </section>

      {/* WHAT PROBLEMS */}
      <section aria-labelledby="problems-title">
        <SectionHeading
          id="problems-title"
          title={t('home.problems.title')}
          subtitle={t('home.problems.subtitle')}
        />
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {CATEGORIES.filter((c) => c.key !== 'other' && c.key !== 'unknown').map((c) => (
            <li key={c.key}>
              <Link
                href={`/form?category=${c.key}`}
                className="surface flex h-full items-center gap-3 rounded-xl2 p-4 text-lg font-medium hover:bg-brand-50 focus-visible:outline-none"
              >
                <span aria-hidden className="text-2xl">{c.icon}</span>
                <span>{t(`category.${c.key}`)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* VOICE FIRST */}
      <section aria-labelledby="voice-title" className="rounded-xl2 bg-brand-900 p-6 sm:p-10 text-white">
        <div className="grid items-center gap-6 sm:grid-cols-[1fr_auto]">
          <div>
            <h2 id="voice-title" className="text-2xl sm:text-3xl font-bold">
              {t('home.voice.title')}
            </h2>
            <p className="mt-3 text-lg text-brand-100">{t('home.voice.body')}</p>
            <div className="mt-6">
              <Button href="/speak" size="lg" variant="secondary">
                <span aria-hidden className="text-xl">🎙️</span>
                {t('home.cta.speak')}
              </Button>
            </div>
          </div>
          <div aria-hidden className="mx-auto text-7xl sm:text-8xl">🎙️</div>
        </div>
      </section>

      {/* LANGUAGES */}
      <section aria-labelledby="lang-title">
        <SectionHeading
          id="lang-title"
          title={t('home.languages.title')}
          subtitle={t('home.languages.body')}
        />
        <ul className="flex flex-wrap gap-2">
          {LOCALES.map((l) => (
            <li
              key={l.code}
              lang={l.code}
              className="surface rounded-full px-4 py-2 text-lg"
            >
              {l.nativeName}
              {!l.ready && <span className="text-muted text-xs ml-2">(soon)</span>}
            </li>
          ))}
        </ul>
      </section>

      {/* CPGRAMS EXPLAINER */}
      <section aria-labelledby="cpgrams-title" className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 id="cpgrams-title" className="text-2xl font-bold">{t('home.cpgrams.title')}</h2>
          <p className="text-muted mt-3">{t('home.cpgrams.body')}</p>
          {cpgrams && (
            <a
              href={cpgrams.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 font-semibold text-brand-700 hover:underline"
            >
              {t('home.cpgrams.official')} ↗
            </a>
          )}
        </Card>
        <Card className="flex flex-col justify-between bg-brand-50">
          <div>
            <h2 className="text-2xl font-bold">{t('guide.title')}</h2>
            <p className="text-muted mt-3">{t('guide.subtitle')}</p>
          </div>
          <div className="mt-5">
            <Button href="/guide" size="lg">{t('guide.title')}</Button>
          </div>
        </Card>
      </section>

      {/* TRUST */}
      <section aria-labelledby="trust-title">
        <Card className="border-2 border-brand-200">
          <h2 id="trust-title" className="text-2xl font-bold">{t('home.trust.title')}</h2>
          <p className="text-muted mt-3 max-w-3xl">{t('home.trust.body')}</p>
        </Card>
      </section>

      {/* FINAL CTA */}
      <section aria-labelledby="final-title" className="text-center">
        <h2 id="final-title" className="text-2xl sm:text-3xl font-bold">
          {t('home.finalcta.title')}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-muted">{t('home.finalcta.body')}</p>
        <div className="mx-auto mt-6 grid max-w-md gap-4">
          <HeroCTA href="/speak" icon="🎙️" label={t('home.cta.speak')} primary />
          <HeroCTA href="/form" icon="📝" label={t('home.cta.type')} />
        </div>
      </section>
    </div>
  );
}
