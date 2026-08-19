'use client';

import React from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import { Card } from '@/components/ui/Card';
import { getLink } from '@/config/officialLinks';

/**
 * Government Information Centre. Each fact links to an OFFICIAL source. Content
 * is intentionally general and cautious — operators should keep the linked
 * official sources up to date via the central officialLinks config.
 */
const ARTICLES: { title: string; body: string; sourceId: string }[] = [
  {
    title: 'How CPGRAMS works',
    body:
      'CPGRAMS is an online platform run by the Government of India for citizens to lodge grievances about public services of Central Government departments and participating organisations. After you submit, the grievance is forwarded to the concerned department for redressal, and you receive a registration number to track it.',
    sourceId: 'cpgrams',
  },
  {
    title: 'How to file a grievance',
    body:
      'On the official portal you register, describe your grievance, choose the relevant department, and submit. Keep your registration number safe. JanSeva helps you prepare a clear complaint beforehand so filing is faster.',
    sourceId: 'cpgrams',
  },
  {
    title: 'What happens after submission',
    body:
      'The concerned department reviews and acts on the grievance. You can track its status online using your registration number. Timelines vary by department.',
    sourceId: 'cpgrams_status',
  },
  {
    title: 'If the matter is not suitable for CPGRAMS',
    body:
      'Some matters — such as issues with private companies, or purely local municipal problems — are handled by other authorities like the National Consumer Helpline or your local body. Use our "Is CPGRAMS right for me?" tool for guidance.',
    sourceId: 'consumer_helpline',
  },
  {
    title: 'Approaching local authorities',
    body:
      'For local issues (roads, water, sanitation, street lights), your municipal corporation or gram panchayat is usually the correct first point of contact. Many states also run their own grievance portals.',
    sourceId: 'india_gov',
  },
];

export default function LearnPage() {
  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-3xl font-bold">{t('nav.learn')}</h1>
      <p className="text-muted mt-2 text-lg">
        General citizen-service information. Always confirm details on the official source.
      </p>

      <div className="mt-6 grid gap-4">
        {ARTICLES.map((a) => {
          const src = getLink(a.sourceId);
          return (
            <Card key={a.title}>
              <h2 className="text-xl font-bold">{a.title}</h2>
              <p className="text-muted mt-2">{a.body}</p>
              {src && (
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline"
                >
                  <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-bold text-green-800">
                    {t('footer.official')}
                  </span>
                  {src.name} ↗
                </a>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
