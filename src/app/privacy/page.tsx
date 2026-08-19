'use client';

import React, { useState } from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { deleteAll } from '@/lib/storage/localStore';

function Block({ titleKey, bodyKey }: { titleKey: string; bodyKey: string }) {
  const { t } = useI18n();
  return (
    <Card>
      <h2 className="text-xl font-bold">{t(titleKey)}</h2>
      <p className="text-muted mt-2">{t(bodyKey)}</p>
    </Card>
  );
}

export default function PrivacyPage() {
  const { t } = useI18n();
  const [done, setDone] = useState(false);

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-3xl font-bold">{t('privacy.title')}</h1>
      <p className="text-muted mt-2 text-lg">{t('privacy.intro')}</p>

      <div className="mt-6 grid gap-4">
        <Block titleKey="privacy.collect.title" bodyKey="privacy.collect.body" />
        <Block titleKey="privacy.why.title" bodyKey="privacy.why.body" />
        <Block titleKey="privacy.retention.title" bodyKey="privacy.retention.body" />
        <Block titleKey="privacy.sensitive.title" bodyKey="privacy.sensitive.body" />
        <Block titleKey="privacy.consent.title" bodyKey="privacy.consent.body" />

        <Card className="border-2 border-red-200">
          <h2 className="text-xl font-bold">{t('privacy.delete.title')}</h2>
          <p className="text-muted mt-2">{t('privacy.delete.body')}</p>
          <div className="mt-4">
            <Button
              variant="danger"
              size="md"
              onClick={() => {
                if (window.confirm(t('privacy.delete.confirm'))) {
                  deleteAll();
                  setDone(true);
                }
              }}
            >
              {t('privacy.delete.button')}
            </Button>
          </div>
          {done && <p className="mt-3 text-green-700">✓ {t('privacy.delete.done')}</p>}
        </Card>
      </div>
    </div>
  );
}
