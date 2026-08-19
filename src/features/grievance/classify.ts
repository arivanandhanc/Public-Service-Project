import type { CategoryKey } from '@/types';
import { CATEGORIES } from '@/config/categories';

/**
 * Deterministic, offline keyword classifier. Multi-lingual keyword lists live
 * in the category config. This cannot hallucinate: if nothing matches, it
 * returns `unknown` rather than guessing a department.
 */
export function classifyCategory(text: string): { category: CategoryKey; confidence: 'low' | 'medium' | 'high' } {
  const lower = text.toLowerCase();
  let best: { category: CategoryKey; hits: number } = { category: 'unknown', hits: 0 };

  for (const c of CATEGORIES) {
    if (!c.keywords.length) continue;
    let hits = 0;
    for (const kw of c.keywords) {
      if (lower.includes(kw.toLowerCase())) {
        // Weight multi-word keywords higher so a specific phrase like
        // "street light" (electricity) beats a generic word like "street" (roads).
        hits += kw.trim().split(/\s+/).length;
      }
    }
    if (hits > best.hits) best = { category: c.key, hits };
  }

  if (best.hits === 0) return { category: 'unknown', confidence: 'low' };
  if (best.hits === 1) return { category: best.category, confidence: 'medium' };
  return { category: best.category, confidence: 'high' };
}

// Emergency detection — multilingual signals. Deliberately high-recall: it is
// safer to show emergency guidance than to miss a real emergency.
const EMERGENCY_SIGNALS = [
  'emergency', 'attack', 'attacking', 'danger', 'dying', 'fire', 'accident',
  'bleeding', 'unconscious', 'suicide', 'kill', 'rape', 'assault', 'help me now',
  'heart attack', 'gas leak',
  // Hindi
  'आग', 'खतरा', 'मार', 'बचाओ', 'दुर्घटना', 'हमला',
  // Tamil
  'தீ', 'ஆபத்து', 'விபத்து', 'தாக்கு', 'காப்பாற்று',
  // Kannada
  'ಬೆಂಕಿ', 'ಅಪಾಯ', 'ಅಪಘಾತ', 'ದಾಳಿ', 'ಉಳಿಸಿ',
];

export function detectEmergency(text: string): boolean {
  const lower = text.toLowerCase();
  return EMERGENCY_SIGNALS.some((s) => lower.includes(s.toLowerCase()));
}

/** Extract a probable reference/complaint number without inventing one. */
export function extractReference(text: string): string | undefined {
  // Look for alphanumeric tokens 6+ chars that contain at least one digit,
  // often near words like "number", "ref", "id".
  const match = text.match(/\b(?=[A-Za-z0-9/-]*\d)[A-Za-z0-9/-]{6,}\b/);
  return match?.[0];
}
