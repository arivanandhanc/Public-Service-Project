'use client';

import React, { useEffect, useState } from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import {
  listGrievances,
  deleteGrievance,
  updateGrievance,
  type SavedGrievance,
} from '@/lib/storage/localStore';

const TIMELINE = [
  'track.timeline.reported',
  'track.timeline.previous',
  'track.timeline.prepared',
  'track.timeline.submitted',
  'track.timeline.reference',
  'track.timeline.awaiting',
  'track.timeline.followup',
];

function Timeline({ g }: { g: SavedGrievance }) {
  const { t } = useI18n();
  // Derive how far along this grievance is from what we know locally.
  const done = new Set<number>([0, 2]); // reported + prepared always done
  if (g.input.previous.complained === 'yes') done.add(1);
  if (g.submittedAt) done.add(3);
  if (g.referenceNumber) done.add(4);
  return (
    <ol className="mt-3 space-y-1">
      {TIMELINE.map((key, i) => (
        <li key={key} className="flex items-center gap-2">
          <span aria-hidden>{done.has(i) ? '✓' : '○'}</span>
          <span className={done.has(i) ? '' : 'text-muted'}>{t(key)}</span>
        </li>
      ))}
    </ol>
  );
}

export default function TrackPage() {
  const { t } = useI18n();
  const [items, setItems] = useState<SavedGrievance[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setItems(listGrievances());
    setReady(true);
  }, []);

  function refresh() {
    setItems(listGrievances());
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-3xl font-bold">{t('track.title')}</h1>
      <p className="text-muted mt-2">{t('track.body')}</p>

      {ready && items.length === 0 && (
        <Card className="mt-6 text-center">
          <p className="text-lg">{t('track.empty')}</p>
          <div className="mt-4">
            <Button href="/form" size="md">{t('track.startNew')}</Button>
          </div>
        </Card>
      )}

      <div className="mt-6 grid gap-4">
        {items.map((g) => (
          <Card key={g.id}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-lg font-semibold">{g.subject || t(`category.${g.category}`)}</p>
                <p className="text-muted text-sm">
                  {new Date(g.createdAt).toLocaleDateString()} · {t(`category.${g.category}`)}
                </p>
              </div>
            </div>

            <p className="mt-2 text-sm">
              <span className="text-muted">{t('track.reference')}: </span>
              {g.referenceNumber || <span className="text-muted">{t('track.noReference')}</span>}
            </p>

            <details className="mt-3">
              <summary className="cursor-pointer font-semibold">{t('track.timeline.title')}</summary>
              <Timeline g={g} />
            </details>

            <div className="mt-4 flex flex-wrap gap-2">
              <Button
                variant="ghost"
                size="md"
                onClick={() => {
                  const when = new Date(Date.now() + 7 * 86400000).toISOString();
                  updateGrievance(g.id, { reminderAt: when });
                  refresh();
                }}
              >
                ⏰ {t('track.reminder')}
              </Button>
              <Button
                variant="danger"
                size="md"
                onClick={() => {
                  deleteGrievance(g.id);
                  refresh();
                }}
              >
                {t('track.delete')}
              </Button>
            </div>
            {g.reminderAt && <p className="mt-2 text-sm text-muted">{t('track.reminderNote')}</p>}
          </Card>
        ))}
      </div>
    </div>
  );
}
