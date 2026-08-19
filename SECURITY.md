# Security

JanSeva handles potentially sensitive grievance information. Security is treated
as a first-class requirement.

## Headers (`next.config.mjs`)

- **Content-Security-Policy** — `default-src 'self'`, `object-src 'none'`,
  `frame-ancestors 'none'`, connections restricted to same-origin. (Dev relaxes
  `script-src` for the Next runtime; tighten with nonces in production.)
- **Strict-Transport-Security** — 2 years, `includeSubDomains; preload`.
- **X-Content-Type-Options: nosniff**, **X-Frame-Options: DENY**,
  **Referrer-Policy: strict-origin-when-cross-origin**.
- **Permissions-Policy** — microphone/geolocation allowed same-origin only;
  camera, payment, USB denied.

## Secrets

- No secrets in client code. `services/ai` is server-only and consumed solely by
  `/api/ai`. API keys come from environment variables and never ship to the
  browser bundle.
- `.env*` files are git-ignored; `.env.example` contains placeholders only.

## Input handling

- `/api/ai` validates the action, enforces a max text length, whitelists the
  locale, and is **per-IP rate limited** (`lib/rateLimit.ts`, 20 req/min).
- React escapes output by default; we render user text as text, never as HTML.
- File uploads (Phase 2) must validate MIME + extension, cap size, store under
  opaque keys (never public URLs), and pass a malware-scan hook before use.

## Privacy-safe logging

`security/redact.ts` strips Aadhaar, bank-account, OTP/PIN/password, phone, and
email patterns before anything is logged. Use `safeLog` instead of `console.*`
for anything touching user data. Sensitive values are never placed in URLs,
analytics, or browser storage beyond the device-local draft the user controls.

## AI safety & prompt injection

- Uploaded/free-text content is **untrusted data, not instructions.** The remote
  provider's system prompt forbids following embedded instructions and forbids
  inventing rules, departments, authorities, laws, reference numbers, or
  outcomes.
- The AI never auto-submits; submission is always an explicit citizen action to
  an official portal.
- On any provider error the system falls back to the deterministic local
  provider, which cannot hallucinate.

## Threats considered

XSS (output encoding, CSP), CSRF (same-origin form-action; no cookie-based
mutations in the MVP), SSRF (server only calls the configured AI host over
HTTPS), injection (parameterised Prisma in Phase 2), rate-limit abuse, sensitive
data leakage (redaction + no server persistence in MVP), API-key exposure
(server-only modules).

## Reporting

For a real deployment, add a `security.txt` and a monitored disclosure contact.
This reference build intentionally ships none.
