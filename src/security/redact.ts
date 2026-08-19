/**
 * Privacy-safe redaction. Removes obviously sensitive identifiers BEFORE any
 * value is written to logs, analytics, or error reports. This is defence in
 * depth — the app also avoids collecting these in the first place.
 *
 * Never rely on this alone to "sanitise" data for storage; its job is to keep
 * secrets out of observability pipelines.
 */

interface Pattern {
  name: string;
  regex: RegExp;
  replacement: string;
}

// Order matters: more specific patterns first. Phone (a 10-digit mobile) is
// matched before the generic account pattern so mobiles aren't mislabelled.
const PATTERNS: Pattern[] = [
  // Aadhaar: 12 digits, often grouped 4-4-4.
  { name: 'aadhaar', regex: /\b\d{4}\s?\d{4}\s?\d{4}\b/g, replacement: '[REDACTED_ID]' },
  // OTP-style short codes labelled as OTP/PIN.
  { name: 'otp', regex: /\b(otp|pin|password|passcode)\b[:\s-]*\w+/gi, replacement: '$1: [REDACTED]' },
  // Emails.
  { name: 'email', regex: /\b[\w.+-]+@[\w-]+\.[\w.-]+\b/g, replacement: '[REDACTED_EMAIL]' },
  // Indian mobile numbers (+91 optional, 10 digits starting 6-9).
  { name: 'phone', regex: /\b(?:\+?91[\s-]?)?[6-9]\d{9}\b/g, replacement: '[REDACTED_PHONE]' },
  // Other long digit runs (bank account numbers, 9–18 digits).
  { name: 'account', regex: /\b\d{9,18}\b/g, replacement: '[REDACTED_ACCOUNT]' },
];

export function redact(input: string): string {
  if (!input) return input;
  let out = input;
  for (const p of PATTERNS) out = out.replace(p.regex, p.replacement);
  return out;
}

/** Deep-redact an arbitrary object for safe logging. */
export function redactObject<T>(value: T): T {
  if (typeof value === 'string') return redact(value) as unknown as T;
  if (Array.isArray(value)) return value.map((v) => redactObject(v)) as unknown as T;
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = redactObject(v);
    return out as T;
  }
  return value;
}

/** Privacy-safe logger. Use everywhere instead of console.* for user data. */
export const safeLog = {
  info(message: string, meta?: unknown) {
    // eslint-disable-next-line no-console
    console.log(redact(message), meta ? redactObject(meta) : '');
  },
  error(message: string, meta?: unknown) {
    // eslint-disable-next-line no-console
    console.error(redact(message), meta ? redactObject(meta) : '');
  },
};
