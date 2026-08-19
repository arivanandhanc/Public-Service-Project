import { NextRequest, NextResponse } from 'next/server';
import { getAIProvider } from '@/services/ai';
import { rateLimit } from '@/lib/rateLimit';
import { safeLog } from '@/security/redact';
import type { LocaleCode, GrievanceDraft } from '@/types';

export const runtime = 'nodejs';

const MAX_TEXT = 5000;
const LOCALES = new Set(['en', 'hi', 'ta', 'kn', 'te', 'ml', 'mr', 'bn', 'gu', 'pa', 'or', 'as', 'ur']);

function clientKey(req: NextRequest): string {
  const fwd = req.headers.get('x-forwarded-for');
  return (fwd?.split(',')[0] || req.headers.get('x-real-ip') || 'anon').trim();
}

export async function POST(req: NextRequest) {
  // Rate limit per IP.
  const rl = rateLimit(`ai:${clientKey(req)}`, { limit: 20, windowMs: 60_000 });
  if (!rl.ok) {
    return NextResponse.json(
      { error: 'rate_limited' },
      { status: 429, headers: { 'Retry-After': String(Math.ceil(rl.retryAfterMs / 1000)) } },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'invalid_json' }, { status: 400 });
  }

  const { action, text, locale, draft } = (body ?? {}) as {
    action?: string;
    text?: string;
    locale?: string;
    draft?: GrievanceDraft;
  };

  const loc = (LOCALES.has(locale ?? '') ? locale : 'en') as LocaleCode;
  const provider = getAIProvider();

  try {
    if (action === 'extract') {
      if (typeof text !== 'string' || !text.trim()) {
        return NextResponse.json({ error: 'missing_text' }, { status: 400 });
      }
      const details = await provider.extract(text.slice(0, MAX_TEXT), loc);
      return NextResponse.json({ provider: provider.name, details });
    }

    if (action === 'enhance') {
      if (!draft || typeof draft.simple !== 'string') {
        return NextResponse.json({ error: 'missing_draft' }, { status: 400 });
      }
      const enhanced = await provider.enhanceDraft(
        {
          subject: String(draft.subject ?? '').slice(0, 300),
          simple: String(draft.simple ?? '').slice(0, MAX_TEXT),
          formal: String(draft.formal ?? '').slice(0, MAX_TEXT),
        },
        loc,
      );
      return NextResponse.json({ provider: provider.name, draft: enhanced });
    }

    return NextResponse.json({ error: 'unknown_action' }, { status: 400 });
  } catch (err) {
    // Never leak internals or user text into logs unredacted.
    safeLog.error('AI route failure', err);
    return NextResponse.json({ error: 'server_error' }, { status: 500 });
  }
}
