import type { GrievanceDraft, GrievanceInput, LocaleCode, QualityCheck } from '@/types';
import { getDraftTemplate } from './draftTemplates';

function fill(tpl: string, vars: Record<string, string>): string {
  return tpl.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
}

function locationString(input: GrievanceInput): string {
  const l = input.location;
  return [l.locality, l.taluk, l.district, l.state].filter(Boolean).join(', ') || (l.freeText ?? '');
}

/**
 * Deterministic grievance draft generator. Produces a "simple" and a "formal"
 * version from the citizen's own words plus respectful scaffolding. It does NOT
 * invent facts, authorities, laws, or outcomes — everything comes from what the
 * citizen provided.
 */
export function generateDraft(
  input: GrievanceInput,
  categoryLabel: string,
  locale: LocaleCode,
): GrievanceDraft {
  const tpl = getDraftTemplate(locale);
  const issue = input.description.trim();
  const location = locationString(input);
  const action = (input.requestedAction || '').trim();

  const subject = `${tpl.subjectPrefix} ${categoryLabel}${location ? ` — ${location}` : ''}`.trim();

  const buildBody = (formal: boolean): string => {
    const lines: string[] = [];
    lines.push(fill(formal ? tpl.openingFormal : tpl.openingSimple, { issue }));
    if (location) lines.push(fill(tpl.location, { location }));

    if (input.previous.complained === 'yes') {
      let prev = fill(tpl.previous, { where: input.previous.where || '—' });
      if (input.previous.approxDate) prev += fill(tpl.previousDate, { date: input.previous.approxDate });
      prev += '.';
      lines.push(prev);
      if (input.previous.referenceNumber) {
        lines.push(`(Ref: ${input.previous.referenceNumber})`);
      }
      if (input.previous.response) {
        lines.push(fill(tpl.response, { response: input.previous.response }));
      }
      lines.push(tpl.noResolution);
    }

    if (action) {
      lines.push(fill(formal ? tpl.requestFormal : tpl.requestSimple, { action }));
    }
    lines.push(formal ? tpl.closingFormal : tpl.closingSimple);

    // Contact block, only if provided.
    const contact: string[] = [];
    if (input.contactName) contact.push(input.contactName);
    if (input.contactPhone) contact.push(input.contactPhone);
    if (input.contactEmail) contact.push(input.contactEmail);
    if (input.assistedBy) contact.push(`(Assisted by: ${input.assistedBy})`);
    if (contact.length) lines.push('\n' + contact.join(' · '));

    return lines.join('\n');
  };

  return {
    subject,
    simple: buildBody(false),
    formal: buildBody(true),
  };
}

/**
 * Pre-submission quality check. Reports what's present and what could be added.
 * Nothing here is forced — the citizen may proceed regardless.
 */
export function checkQuality(input: GrievanceInput, authorityKnown: boolean): QualityCheck {
  const present: string[] = [];
  const missing: string[] = [];

  const hasProblem = input.description.trim().length >= 15;
  hasProblem ? present.push('quality.have.problem') : missing.push('quality.missing.problem');

  const hasLocation = Boolean(locationString(input));
  hasLocation ? present.push('quality.have.location') : missing.push('quality.missing.location');

  authorityKnown
    ? present.push('quality.have.authority')
    : missing.push('quality.missing.authority');

  const hasAction = Boolean(input.requestedAction?.trim());
  hasAction ? present.push('quality.have.action') : missing.push('quality.missing.action');

  if (input.previous.complained === 'yes') present.push('quality.have.previous');

  return {
    ready: hasProblem && hasLocation,
    present,
    missing,
  };
}
