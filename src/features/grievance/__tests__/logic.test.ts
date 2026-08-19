import { describe, it, expect } from 'vitest';
import { classifyCategory, detectEmergency, extractReference } from '../classify';
import { analyzeGrievance } from '../guidanceEngine';
import { generateDraft, checkQuality } from '../draftGenerator';
import { redact } from '@/security/redact';
import type { GrievanceInput } from '@/types';

function baseInput(over: Partial<GrievanceInput> = {}): GrievanceInput {
  return {
    language: 'en',
    category: 'unknown',
    description: '',
    location: {},
    previous: { complained: 'no' },
    ...over,
  };
}

describe('classifyCategory', () => {
  it('detects water issues', () => {
    expect(classifyCategory('There is no drinking water in our village').category).toBe('water');
  });
  it('detects street light (electricity) issues', () => {
    expect(classifyCategory('the street light is broken').category).toBe('electricity');
  });
  it('returns unknown when nothing matches', () => {
    const r = classifyCategory('xyzzy something vague');
    expect(r.category).toBe('unknown');
    expect(r.confidence).toBe('low');
  });
  it('works with Tamil keywords', () => {
    expect(classifyCategory('எங்க ஊர்ல குடிநீர் வரவில்லை').category).toBe('water');
  });
});

describe('detectEmergency', () => {
  it('flags emergencies (English)', () => {
    expect(detectEmergency('there is a fire in my house help me now')).toBe(true);
  });
  it('flags emergencies (Hindi)', () => {
    expect(detectEmergency('घर में आग लग गई है')).toBe(true);
  });
  it('does not flag ordinary grievances', () => {
    expect(detectEmergency('the road has potholes for months')).toBe(false);
  });
});

describe('extractReference', () => {
  it('pulls an alphanumeric reference', () => {
    expect(extractReference('my complaint number is ABC123456')).toBe('ABC123456');
  });
  it('returns undefined when none present', () => {
    expect(extractReference('no numbers here')).toBeUndefined();
  });
});

describe('analyzeGrievance', () => {
  it('routes local water issues to local body, not CPGRAMS', () => {
    const r = analyzeGrievance(baseInput({ category: 'water', description: 'no water supply' }));
    expect(r.channel).toBe('local_body');
    expect(r.cpgramsSuitable).toBe('unlikely');
  });
  it('routes pension to CPGRAMS as likely', () => {
    const r = analyzeGrievance(baseInput({ category: 'pension', description: 'pension not received' }));
    expect(r.channel).toBe('cpgrams');
    expect(r.cpgramsSuitable).toBe('likely');
  });
  it('short-circuits on emergencies', () => {
    const r = analyzeGrievance(baseInput({ description: 'someone is attacking me right now' }));
    expect(r.isEmergency).toBe(true);
    expect(r.channel).toBe('emergency');
  });
  it('respects explicit subject from the guide tool', () => {
    const r = analyzeGrievance(baseInput({ description: 'x' }), { subject: 'private_company' });
    expect(r.channel).toBe('consumer');
  });
});

describe('generateDraft', () => {
  it('includes the citizen text and previous-complaint escalation', () => {
    const input = baseInput({
      category: 'electricity',
      description: 'Street light broken for three months',
      location: { state: 'Karnataka', district: 'Bengaluru Urban' },
      previous: { complained: 'yes', where: 'Municipal office', response: 'No reply' },
      requestedAction: 'Please repair it',
    });
    const d = generateDraft(input, 'Electricity', 'en');
    expect(d.subject).toContain('Electricity');
    expect(d.simple).toContain('Street light broken');
    expect(d.formal).toContain('Municipal office');
    expect(d.formal).toContain('unresolved');
  });
});

describe('checkQuality', () => {
  it('is ready with problem + location', () => {
    const q = checkQuality(
      baseInput({ description: 'Street light broken for months', location: { state: 'Karnataka' } }),
      true,
    );
    expect(q.ready).toBe(true);
  });
  it('flags missing details', () => {
    const q = checkQuality(baseInput({ description: 'x' }), false);
    expect(q.ready).toBe(false);
    expect(q.missing.length).toBeGreaterThan(0);
  });
});

describe('redact', () => {
  it('redacts Aadhaar-like numbers', () => {
    expect(redact('my id is 1234 5678 9012')).toContain('[REDACTED_ID]');
  });
  it('redacts phone numbers', () => {
    expect(redact('call me on 9876543210')).toContain('[REDACTED_PHONE]');
  });
  it('redacts emails', () => {
    expect(redact('email me at test@example.com')).toContain('[REDACTED_EMAIL]');
  });
  it('leaves ordinary text intact', () => {
    expect(redact('the road is broken')).toBe('the road is broken');
  });
});
