'use client';

import React, { useMemo, useState } from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { TextField, TextArea, SelectField } from '@/components/ui/Field';
import { VoiceInput } from '@/components/VoiceInput';
import { ReadAloud } from '@/components/ReadAloud';
import { CATEGORIES } from '@/config/categories';
import { INDIAN_STATES } from '@/config/states';
import { getLinks } from '@/config/officialLinks';
import type { CategoryKey, GrievanceDraft, GrievanceInput, GuidanceResult } from '@/types';
import { classifyCategory, detectEmergency } from './classify';
import { analyzeGrievance, suggestedLocaleForState } from './guidanceEngine';
import { generateDraft, checkQuality } from './draftGenerator';
import { EmergencyNotice } from './EmergencyNotice';
import { saveGrievance, updateGrievance } from '@/lib/storage/localStore';
import { OfficialLinkCard } from '@/components/OfficialLinkCard';

type Mode = 'speak' | 'form';

function emptyInput(locale: GrievanceInput['language'], category: CategoryKey): GrievanceInput {
  return {
    language: locale,
    category,
    description: '',
    location: {},
    previous: { complained: 'no' },
  };
}

export function GrievanceFlow({
  mode,
  initialCategory = 'unknown',
}: {
  mode: Mode;
  initialCategory?: CategoryKey;
}) {
  const { t, locale, setLocale } = useI18n();
  const [input, setInput] = useState<GrievanceInput>(() => emptyInput(locale, initialCategory));
  const [emergencyAck, setEmergencyAck] = useState(false);
  const [showEmergency, setShowEmergency] = useState(false);
  const [draft, setDraft] = useState<GrievanceDraft | null>(null);
  const [draftMode, setDraftMode] = useState<'simple' | 'formal'>('simple');
  const [confirmed, setConfirmed] = useState(false);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [reference, setReference] = useState('');
  const [langSuggestDismissed, setLangSuggestDismissed] = useState(false);

  const steps = useMemo<string[]>(
    () =>
      mode === 'form'
        ? ['category', 'what', 'where', 'previous', 'action', 'contact', 'guidance', 'draft', 'review', 'submit']
        : ['speak', 'where', 'previous', 'contact', 'guidance', 'draft', 'review', 'submit'],
    [mode],
  );
  const [stepIdx, setStepIdx] = useState(0);
  const step = steps[stepIdx];

  const guidance: GuidanceResult = useMemo(
    () => analyzeGrievance({ ...input, language: locale }),
    [input, locale],
  );
  const authorityKnown = guidance.channel !== 'unknown';
  const quality = useMemo(() => checkQuality(input, authorityKnown), [input, authorityKnown]);

  function patch(p: Partial<GrievanceInput>) {
    setInput((cur) => ({ ...cur, ...p }));
  }
  function patchLocation(p: Partial<GrievanceInput['location']>) {
    setInput((cur) => ({ ...cur, location: { ...cur.location, ...p } }));
  }
  function patchPrevious(p: Partial<GrievanceInput['previous']>) {
    setInput((cur) => ({ ...cur, previous: { ...cur.previous, ...p } }));
  }

  function goNext() {
    setStepIdx((i) => Math.min(steps.length - 1, i + 1));
  }
  function goBack() {
    setStepIdx((i) => Math.max(0, i - 1));
  }

  // Called after a description is captured (speak/what) — runs emergency + classify.
  function afterDescription(text: string) {
    const category =
      input.category !== 'unknown' ? input.category : classifyCategory(text).category;
    patch({ description: text, category });
    if (detectEmergency(text) && !emergencyAck) {
      setShowEmergency(true);
      return;
    }
    goNext();
  }

  function buildDraft() {
    const categoryLabel = t(`category.${input.category}`);
    const d = generateDraft({ ...input, language: locale }, categoryLabel, locale);
    setDraft(d);
  }

  function handleSave() {
    const record = saveGrievance({
      category: input.category,
      subject: draft?.subject ?? '',
      channel: guidance.channel,
      input: { ...input, language: locale },
      draftSimple: draft?.simple ?? '',
      draftFormal: draft?.formal ?? '',
    });
    setSavedId(record.id);
  }

  function handleSaveReference() {
    if (!savedId) handleSave();
    const id = savedId;
    if (id) updateGrievance(id, { referenceNumber: reference, submittedAt: new Date().toISOString() });
  }

  const draftText = draft ? (draftMode === 'simple' ? draft.simple : draft.formal) : '';

  // ----- Emergency overlay short-circuits everything -----
  if (showEmergency) {
    return (
      <EmergencyNotice
        onContinue={() => {
          setEmergencyAck(true);
          setShowEmergency(false);
          goNext();
        }}
      />
    );
  }

  const stepNumber = stepIdx + 1;
  const suggestedLang = suggestedLocaleForState(input.location.state);

  return (
    <div className="mx-auto max-w-2xl">
      {/* Progress */}
      {step !== 'submit' && (
        <p className="text-muted text-sm mb-4" aria-live="polite">
          {t('wizard.step', { current: stepNumber, total: steps.length })}
        </p>
      )}

      {/* STEP: category (form only) */}
      {step === 'category' && (
        <section aria-labelledby="s-cat">
          <h1 id="s-cat" className="text-2xl font-bold">{t('wizard.category.q')}</h1>
          <p className="text-muted mt-1">{t('wizard.category.help')}</p>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {CATEGORIES.map((c) => (
              <li key={c.key}>
                <button
                  type="button"
                  onClick={() => {
                    patch({ category: c.key });
                    goNext();
                  }}
                  aria-pressed={input.category === c.key}
                  className={`surface flex h-full w-full flex-col items-center gap-2 rounded-xl2 p-4 text-center text-base font-medium hover:bg-brand-50 ${
                    input.category === c.key ? 'ring-2 ring-brand-500' : ''
                  }`}
                >
                  <span aria-hidden className="text-3xl">{c.icon}</span>
                  <span>{t(`category.${c.key}`)}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* STEP: speak */}
      {step === 'speak' && (
        <section aria-labelledby="s-speak">
          <h1 id="s-speak" className="sr-only">{t('voice.prompt')}</h1>
          <VoiceInput initialText={input.description} onConfirm={afterDescription} />
        </section>
      )}

      {/* STEP: what (form) */}
      {step === 'what' && (
        <section aria-labelledby="s-what">
          <h1 id="s-what" className="text-2xl font-bold">{t('wizard.what.q')}</h1>
          <TextArea
            id="what"
            label={t('wizard.what.q')}
            hint={t('wizard.what.help')}
            className="mt-3 [&_label]:sr-only"
            value={input.description}
            onChange={(e) => patch({ description: e.target.value })}
            placeholder={t('wizard.what.placeholder')}
          />
          <FlowNav
            onBack={goBack}
            onNext={() => afterDescription(input.description)}
            nextDisabled={input.description.trim().length < 3}
          />
        </section>
      )}

      {/* STEP: where */}
      {step === 'where' && (
        <section aria-labelledby="s-where">
          <h1 id="s-where" className="text-2xl font-bold">{t('wizard.where.q')}</h1>
          <p className="text-muted mt-1">{t('wizard.where.help')}</p>

          <div className="mt-4 grid gap-4">
            <SelectField
              id="state"
              label={t('wizard.where.state')}
              value={input.location.state ?? ''}
              onChange={(e) => patchLocation({ state: e.target.value || undefined })}
            >
              <option value="">{t('wizard.where.selectState')}</option>
              {INDIAN_STATES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </SelectField>

            {/* Location-based language suggestion — never auto-switches. */}
            {suggestedLang && suggestedLang !== locale && !langSuggestDismissed && (
              <div className="rounded-xl2 border-2 border-brand-200 bg-brand-50 p-4">
                <p>{t('lang.suggest', { state: input.location.state ?? '', lang: t('app.name') })}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button size="md" onClick={() => setLocale(suggestedLang)}>
                    {t('lang.continueIn', { lang: suggestedLang.toUpperCase() })}
                  </Button>
                  <Button size="md" variant="ghost" onClick={() => setLangSuggestDismissed(true)}>
                    {t('lang.continueIn', { lang: 'English' })}
                  </Button>
                </div>
              </div>
            )}

            <TextField
              id="district"
              label={t('wizard.where.district')}
              value={input.location.district ?? ''}
              onChange={(e) => patchLocation({ district: e.target.value })}
            />
            <TextField
              id="taluk"
              label={t('wizard.where.taluk')}
              value={input.location.taluk ?? ''}
              onChange={(e) => patchLocation({ taluk: e.target.value })}
            />
            <TextField
              id="locality"
              label={t('wizard.where.locality')}
              value={input.location.locality ?? ''}
              onChange={(e) => patchLocation({ locality: e.target.value })}
            />
          </div>
          <FlowNav onBack={goBack} onNext={goNext} showSkip onSkip={goNext} />
        </section>
      )}

      {/* STEP: previous complaint */}
      {step === 'previous' && (
        <section aria-labelledby="s-prev">
          <h1 id="s-prev" className="text-2xl font-bold">{t('wizard.previous.q')}</h1>
          <p className="text-muted mt-1">{t('wizard.previous.help')}</p>

          <div className="mt-4 grid grid-cols-3 gap-3">
            {(['yes', 'no', 'unsure'] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => patchPrevious({ complained: v })}
                aria-pressed={input.previous.complained === v}
                className={`surface rounded-xl2 p-4 text-lg font-medium hover:bg-brand-50 ${
                  input.previous.complained === v ? 'ring-2 ring-brand-500' : ''
                }`}
              >
                {t(`wizard.previous.${v}`)}
              </button>
            ))}
          </div>

          {input.previous.complained === 'yes' && (
            <div className="mt-5 grid gap-4">
              <TextField
                id="prev-where"
                label={t('wizard.previous.where')}
                value={input.previous.where ?? ''}
                onChange={(e) => patchPrevious({ where: e.target.value })}
                placeholder={t('wizard.previous.wherePlaceholder')}
              />
              <TextField
                id="prev-date"
                label={t('wizard.previous.date')}
                value={input.previous.approxDate ?? ''}
                onChange={(e) => patchPrevious({ approxDate: e.target.value })}
              />
              <TextField
                id="prev-ref"
                label={t('wizard.previous.ref')}
                value={input.previous.referenceNumber ?? ''}
                onChange={(e) => patchPrevious({ referenceNumber: e.target.value })}
              />
              <TextArea
                id="prev-resp"
                label={t('wizard.previous.response')}
                value={input.previous.response ?? ''}
                onChange={(e) => patchPrevious({ response: e.target.value })}
                placeholder={t('wizard.previous.responsePlaceholder')}
              />
            </div>
          )}
          <FlowNav onBack={goBack} onNext={goNext} />
        </section>
      )}

      {/* STEP: action (form only) */}
      {step === 'action' && (
        <section aria-labelledby="s-action">
          <h1 id="s-action" className="text-2xl font-bold">{t('wizard.action.q')}</h1>
          <TextArea
            id="action"
            label={t('wizard.action.q')}
            hint={t('wizard.action.help')}
            className="mt-3 [&_label]:sr-only"
            value={input.requestedAction ?? ''}
            onChange={(e) => patch({ requestedAction: e.target.value })}
            placeholder={t('wizard.action.placeholder')}
          />
          <FlowNav onBack={goBack} onNext={goNext} showSkip onSkip={goNext} />
        </section>
      )}

      {/* STEP: contact */}
      {step === 'contact' && (
        <section aria-labelledby="s-contact">
          <h1 id="s-contact" className="text-2xl font-bold">{t('wizard.contact.q')}</h1>
          <p className="text-muted mt-1">{t('wizard.contact.help')}</p>
          <div className="mt-4 grid gap-4">
            <TextField
              id="c-name"
              label={t('wizard.contact.name')}
              value={input.contactName ?? ''}
              onChange={(e) => patch({ contactName: e.target.value })}
              autoComplete="name"
            />
            <TextField
              id="c-phone"
              label={t('wizard.contact.phone')}
              inputMode="tel"
              value={input.contactPhone ?? ''}
              onChange={(e) => patch({ contactPhone: e.target.value })}
              autoComplete="tel"
            />
            <TextField
              id="c-email"
              label={t('wizard.contact.email')}
              inputMode="email"
              value={input.contactEmail ?? ''}
              onChange={(e) => patch({ contactEmail: e.target.value })}
              autoComplete="email"
            />
            <div className="rounded-xl2 border border-[var(--border)] p-4">
              <label className="flex items-center gap-3 text-lg">
                <input
                  type="checkbox"
                  className="h-6 w-6"
                  checked={Boolean(input.assistedBy !== undefined)}
                  onChange={(e) => patch({ assistedBy: e.target.checked ? '' : undefined })}
                />
                {t('wizard.contact.helper')}
              </label>
              {input.assistedBy !== undefined && (
                <TextField
                  id="helper"
                  label={t('wizard.contact.helperName')}
                  className="mt-3"
                  value={input.assistedBy}
                  onChange={(e) => patch({ assistedBy: e.target.value })}
                />
              )}
            </div>
          </div>
          <FlowNav onBack={goBack} onNext={goNext} showSkip onSkip={goNext} nextLabel={t('wizard.finish')} />
        </section>
      )}

      {/* STEP: guidance */}
      {step === 'guidance' && (
        <section aria-labelledby="s-guid">
          <h1 id="s-guid" className="text-2xl font-bold">{t('guidance.title')}</h1>
          <Card className="mt-4">
            <p className="text-muted text-sm font-semibold">{t('guidance.issue')}</p>
            <p className="mt-1 text-lg">
              {t(`category.${input.category}`)} — {input.description.slice(0, 160)}
            </p>
          </Card>
          <Card className="mt-4 bg-brand-50">
            <p className="text-muted text-sm font-semibold">{t('guidance.suggestion')}</p>
            <p className="mt-1 text-lg">{t(guidance.explanationKey)}</p>
            <p className="text-muted mt-3 text-sm">{t('guidance.cpgramsNote')}</p>
            {guidance.confidence === 'low' && (
              <p className="mt-2 text-amber-800">{t('guidance.confidence.low')}</p>
            )}
          </Card>
          <FlowNav
            onBack={goBack}
            onNext={() => {
              buildDraft();
              goNext();
            }}
            nextLabel={t('guidance.proceed')}
          />
        </section>
      )}

      {/* STEP: draft */}
      {step === 'draft' && draft && (
        <section aria-labelledby="s-draft">
          <h1 id="s-draft" className="text-2xl font-bold">{t('draft.title')}</h1>

          {/* Quality check */}
          <div className="mt-3 rounded-xl2 border-2 border-[var(--border)] p-4">
            <p className="font-semibold">
              {quality.ready
                ? `✓ ${t('quality.ready')}`
                : t('quality.needMore', { count: quality.missing.length })}
            </p>
            {quality.missing.length > 0 && (
              <>
                <ul className="mt-2 list-disc pl-5 text-muted">
                  {quality.missing.map((m) => (
                    <li key={m}>{t(m)}</li>
                  ))}
                </ul>
                <p className="text-muted mt-1 text-sm">{t('quality.optional')}</p>
              </>
            )}
          </div>

          {/* Simple / formal toggle */}
          <div className="mt-4 flex gap-2" role="tablist" aria-label={t('draft.title')}>
            {(['simple', 'formal'] as const).map((m) => (
              <button
                key={m}
                role="tab"
                aria-selected={draftMode === m}
                onClick={() => setDraftMode(m)}
                className={`flex-1 rounded-xl2 px-4 py-3 text-lg font-semibold ${
                  draftMode === m ? 'bg-brand-600 text-white' : 'surface'
                }`}
              >
                {t(`draft.${m}`)}
              </button>
            ))}
          </div>
          <p className="text-muted mt-2 text-sm">
            {draftMode === 'simple' ? t('draft.simpleDesc') : t('draft.formalDesc')}
          </p>

          <Card className="mt-3">
            <p className="text-muted text-sm font-semibold">{t('draft.subjectLabel')}</p>
            <p className="font-semibold">{draft.subject}</p>
            <pre className="mt-3 whitespace-pre-wrap font-sans text-lg leading-relaxed">
              {draftText}
            </pre>
          </Card>

          <div className="mt-4 flex flex-wrap gap-3">
            <ReadAloud text={`${draft.subject}. ${draftText}`} />
            <CopyButton text={`${draft.subject}\n\n${draftText}`} />
          </div>

          <FlowNav onBack={goBack} onNext={goNext} nextLabel={t('common.continue')} />
        </section>
      )}

      {/* STEP: review */}
      {step === 'review' && draft && (
        <section aria-labelledby="s-review">
          <h1 id="s-review" className="text-2xl font-bold">{t('review.title')}</h1>
          <p className="text-muted mt-1">{t('review.subtitle')}</p>

          <dl className="mt-4 grid gap-3">
            <ReviewRow label={t('review.name')} value={input.contactName} />
            <ReviewRow
              label={t('review.contact')}
              value={[input.contactPhone, input.contactEmail].filter(Boolean).join(' · ')}
            />
            <ReviewRow
              label={t('review.location')}
              value={[input.location.locality, input.location.taluk, input.location.district, input.location.state]
                .filter(Boolean)
                .join(', ')}
            />
            <ReviewRow label={t('review.complaint')} value={draftText} />
            {input.previous.complained === 'yes' && (
              <ReviewRow
                label={t('review.previous')}
                value={[input.previous.where, input.previous.approxDate, input.previous.referenceNumber, input.previous.response]
                  .filter(Boolean)
                  .join(' · ')}
              />
            )}
            <ReviewRow label={t('review.authority')} value={t(guidance.explanationKey)} />
            {input.assistedBy ? <ReviewRow label={t('review.assistedBy')} value={input.assistedBy} /> : null}
          </dl>

          <label className="mt-5 flex items-start gap-3 rounded-xl2 border-2 border-brand-200 p-4 text-lg">
            <input
              type="checkbox"
              className="mt-1 h-6 w-6"
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
            />
            {t('review.confirm')}
          </label>

          <FlowNav
            onBack={goBack}
            onNext={goNext}
            nextDisabled={!confirmed}
            backLabel={t('review.edit')}
          />
        </section>
      )}

      {/* STEP: submit */}
      {step === 'submit' && draft && (
        <section aria-labelledby="s-submit">
          <h1 id="s-submit" className="text-2xl font-bold">{t('submit.title')}</h1>
          <p className="text-muted mt-2">{t('submit.body')}</p>

          <div className="mt-4 flex flex-wrap gap-3">
            <CopyButton text={`${draft.subject}\n\n${draftText}`} label={t('submit.copyFirst')} />
          </div>

          <div className="mt-5 grid gap-3">
            {getLinks(guidance.officialLinkIds).map((link) => (
              <OfficialLinkCard key={link.id} link={link} onClick={handleSave} />
            ))}
          </div>

          <p className="mt-3 text-sm text-amber-800">⚠️ {t('submit.externalNote')}</p>

          {/* Save reference number locally */}
          <Card className="mt-6">
            <p>{t('submit.saveRef')}</p>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row">
              <input
                aria-label={t('submit.refPlaceholder')}
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                placeholder={t('submit.refPlaceholder')}
                className="w-full rounded-xl2 border-2 border-[var(--border)] p-4 text-lg"
              />
              <Button size="md" onClick={handleSaveReference} disabled={!reference.trim()}>
                {t('submit.saveLocal')}
              </Button>
            </div>
            {savedId && reference && (
              <p className="mt-3 text-green-700">✓ {t('submit.savedLocally')}</p>
            )}
          </Card>

          <div className="mt-6">
            <Button href="/track" variant="secondary" size="md">
              {t('nav.track')}
            </Button>
          </div>
        </section>
      )}
    </div>
  );
}

function FlowNav({
  onBack,
  onNext,
  onSkip,
  showSkip,
  nextDisabled,
  nextLabel,
  backLabel,
}: {
  onBack: () => void;
  onNext: () => void;
  onSkip?: () => void;
  showSkip?: boolean;
  nextDisabled?: boolean;
  nextLabel?: string;
  backLabel?: string;
}) {
  const { t } = useI18n();
  return (
    <div className="mt-8 flex items-center justify-between gap-3">
      <Button variant="ghost" size="md" onClick={onBack}>
        ← {backLabel ?? t('wizard.back')}
      </Button>
      <div className="flex items-center gap-2">
        {showSkip && onSkip && (
          <Button variant="ghost" size="md" onClick={onSkip}>
            {t('wizard.skip')}
          </Button>
        )}
        <Button size="md" onClick={onNext} disabled={nextDisabled}>
          {nextLabel ?? t('wizard.next')} →
        </Button>
      </div>
    </div>
  );
}

function ReviewRow({ label, value }: { label: string; value?: string }) {
  const { t } = useI18n();
  return (
    <div className="surface rounded-xl2 p-4">
      <dt className="text-muted text-sm font-semibold">{label}</dt>
      <dd className="mt-1 whitespace-pre-wrap">{value?.trim() || t('review.none')}</dd>
    </div>
  );
}

function CopyButton({ text, label }: { text: string; label?: string }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  return (
    <Button
      variant="secondary"
      size="md"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          /* clipboard blocked — user can select manually */
        }
      }}
    >
      <span aria-hidden>📋</span>
      {copied ? t('draft.copied') : label ?? t('draft.copy')}
    </Button>
  );
}
