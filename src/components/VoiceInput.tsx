'use client';

import React, { useState } from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import { useSpeechRecognition } from '@/services/speech/useSpeechRecognition';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

/**
 * Reusable voice assistant. Captures speech, shows a recording indicator and
 * live transcript, then lets the citizen confirm / edit / retry. Falls back to
 * a plain textarea whenever speech isn't available or is denied.
 */
export function VoiceInput({
  onConfirm,
  initialText = '',
}: {
  onConfirm: (text: string) => void;
  initialText?: string;
}) {
  const { t, locale } = useI18n();
  const speech = useSpeechRecognition(locale);
  const [editing, setEditing] = useState(false);
  const [manual, setManual] = useState(initialText);

  const listening = speech.status === 'listening';
  const showFallback =
    speech.status === 'unsupported' || speech.status === 'denied' || editing;
  const text = speech.transcript || manual;

  function handleConfirm() {
    const finalText = (editing ? manual : speech.transcript || manual).trim();
    if (finalText) onConfirm(finalText);
  }

  return (
    <div className="mx-auto max-w-xl text-center">
      {!showFallback && (
        <>
          <p className="text-xl font-semibold">{t('voice.prompt')}</p>

          <div className="my-8 flex flex-col items-center">
            <button
              type="button"
              onClick={listening ? speech.stop : speech.start}
              aria-pressed={listening}
              aria-label={listening ? t('voice.stop') : t('voice.start')}
              className={cn(
                'flex h-32 w-32 items-center justify-center rounded-full text-5xl text-white transition-colors',
                listening ? 'bg-red-600 recording-pulse' : 'bg-brand-600 hover:bg-brand-700',
              )}
            >
              <span aria-hidden>{listening ? '🔴' : '🎙️'}</span>
            </button>
            <p className="mt-4 text-lg" aria-live="polite">
              {listening ? t('voice.listening') : t('voice.hint')}
            </p>
            {listening && <p className="text-muted mt-1">{t('voice.stopHint')}</p>}
          </div>

          {(speech.transcript || speech.interim) && (
            <div className="surface rounded-xl2 p-4 text-left" aria-live="polite">
              <p className="text-muted text-sm font-semibold">{t('voice.weHeard')}</p>
              <p className="mt-1 text-lg">
                {speech.transcript}{' '}
                <span className="text-muted">{speech.interim}</span>
              </p>
            </div>
          )}

          {speech.status === 'error' && (
            <p className="mt-3 text-red-700">{t('voice.unsupported')}</p>
          )}

          {speech.transcript && !listening && (
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <Button onClick={handleConfirm} size="md">
                ✓ {t('voice.correct')}
              </Button>
              <Button
                variant="secondary"
                size="md"
                onClick={() => {
                  setManual(speech.transcript);
                  setEditing(true);
                }}
              >
                ✏️ {t('voice.edit')}
              </Button>
              <Button variant="ghost" size="md" onClick={speech.start}>
                🎙️ {t('voice.again')}
              </Button>
            </div>
          )}

          <div className="mt-6">
            <button
              type="button"
              onClick={() => {
                setManual(speech.transcript);
                setEditing(true);
              }}
              className="text-brand-700 underline"
            >
              {t('voice.typeInstead')}
            </button>
          </div>
        </>
      )}

      {showFallback && (
        <div className="text-left">
          {speech.status === 'denied' && (
            <p className="mb-3 rounded-lg bg-amber-50 p-3 text-amber-900">{t('voice.noPermission')}</p>
          )}
          {speech.status === 'unsupported' && (
            <p className="mb-3 rounded-lg bg-amber-50 p-3 text-amber-900">{t('voice.unsupported')}</p>
          )}
          <label htmlFor="voice-manual" className="text-lg font-semibold">
            {t('voice.prompt')}
          </label>
          <textarea
            id="voice-manual"
            value={manual}
            onChange={(e) => setManual(e.target.value)}
            rows={6}
            className="mt-2 w-full rounded-xl2 border-2 border-[var(--border)] p-4 text-lg focus-visible:outline-none"
            placeholder={t('wizard.what.placeholder')}
          />
          <div className="mt-4">
            <Button onClick={handleConfirm} size="lg" fullWidth disabled={!manual.trim()}>
              {t('common.continue')}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
