'use client';

import React from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import { useReadAloud } from '@/services/speech/useReadAloud';
import { Button } from '@/components/ui/Button';

/** "Read it to me" — reads the given text aloud in the current language. */
export function ReadAloud({ text }: { text: string }) {
  const { t, locale } = useI18n();
  const tts = useReadAloud(locale);

  if (!tts.supported) {
    return <p className="text-muted text-sm">{t('read.unsupported')}</p>;
  }

  return (
    <Button
      type="button"
      variant={tts.speaking ? 'danger' : 'secondary'}
      size="md"
      onClick={() => (tts.speaking ? tts.stop() : tts.speak(text))}
      aria-pressed={tts.speaking}
    >
      <span aria-hidden className="text-xl">🔊</span>
      {tts.speaking ? t('read.stop') : t('read.listen')}
    </Button>
  );
}
