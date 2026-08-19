'use client';

import React, { useState } from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { OfficialLinkCard } from '@/components/OfficialLinkCard';
import { getLinks } from '@/config/officialLinks';
import type { Channel, SubjectOfComplaint } from '@/types';

const SUBJECTS: SubjectOfComplaint[] = [
  'central_govt',
  'state_govt',
  'local_body',
  'private_company',
  'individual',
  'police',
  'court',
  'unknown',
];

// Map the "who is it about" answer to a channel + explanation + official links.
function resolve(subject: SubjectOfComplaint): {
  channel: Channel;
  explanationKey: string;
  linkIds: string[];
} {
  switch (subject) {
    case 'central_govt':
      return { channel: 'cpgrams', explanationKey: 'guidance.channel.cpgrams', linkIds: ['cpgrams'] };
    case 'state_govt':
      return { channel: 'state_portal', explanationKey: 'guidance.channel.state_portal', linkIds: ['india_gov'] };
    case 'local_body':
      return { channel: 'local_body', explanationKey: 'guidance.channel.local_body', linkIds: ['india_gov'] };
    case 'private_company':
      return { channel: 'consumer', explanationKey: 'guidance.channel.consumer', linkIds: ['consumer_helpline'] };
    case 'police':
      return { channel: 'police', explanationKey: 'guidance.channel.police', linkIds: ['india_gov'] };
    case 'court':
      return { channel: 'court', explanationKey: 'guidance.channel.court', linkIds: [] };
    case 'individual':
      return { channel: 'unknown', explanationKey: 'guidance.channel.unknown', linkIds: ['india_gov'] };
    case 'unknown':
    default:
      return { channel: 'unknown', explanationKey: 'guidance.channel.unknown', linkIds: ['cpgrams', 'india_gov'] };
  }
}

export function CpgramsTool() {
  const { t } = useI18n();
  const [subject, setSubject] = useState<SubjectOfComplaint | null>(null);
  const result = subject ? resolve(subject) : null;

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-3xl font-bold">{t('guide.title')}</h1>
      <p className="text-muted mt-2 text-lg">{t('guide.subtitle')}</p>

      {!result && (
        <section aria-labelledby="g-q" className="mt-6">
          <h2 id="g-q" className="text-xl font-semibold">{t('guide.q.subject')}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {SUBJECTS.map((s) => (
              <li key={s}>
                <button
                  type="button"
                  onClick={() => setSubject(s)}
                  className="surface w-full rounded-xl2 p-4 text-left text-lg font-medium hover:bg-brand-50"
                >
                  {t(`guide.a.${s}`)}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {result && (
        <section aria-labelledby="g-r" className="mt-6">
          <h2 id="g-r" className="text-xl font-semibold">{t('guide.result.title')}</h2>
          <Card className="mt-3 bg-brand-50">
            <p className="text-lg">{t(result.explanationKey)}</p>
            <p className="text-muted mt-3 text-sm">{t('guidance.cpgramsNote')}</p>
          </Card>

          {result.linkIds.length > 0 && (
            <div className="mt-4 grid gap-3">
              {getLinks(result.linkIds).map((link) => (
                <OfficialLinkCard key={link.id} link={link} />
              ))}
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/form" size="md">{t('guide.prepare')}</Button>
            <Button variant="ghost" size="md" onClick={() => setSubject(null)}>
              {t('guide.restart')}
            </Button>
          </div>
        </section>
      )}
    </div>
  );
}
