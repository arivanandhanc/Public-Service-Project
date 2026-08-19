# Architecture

## Principles

1. **Accessibility over aesthetics.** Large touch targets, high contrast,
   readable type, voice-first, minimal JS.
2. **Privacy-first by default.** In the MVP the grievance never leaves the
   device unless the citizen explicitly opens the official portal. AI calls are
   opt-in enhancement and go server-side.
3. **No fake integrations.** Where no official API exists, we route the citizen
   to the official website. We never claim to submit on their behalf.
4. **Deterministic core, AI as enhancement.** Classification, routing, emergency
   detection and draft generation are deterministic (no hallucination). A remote
   AI provider can improve wording but cannot add facts.

## Data flow (North Star)

```
Speak / Type  ──►  description (in the citizen's language)
      │
      ├─ emergency detection ─► EmergencyNotice (official helplines)
      │
      ▼
classifyCategory ──► GrievanceInput (category, location, previous complaint, action, contact)
      │
      ▼
analyzeGrievance (Guidance Engine) ──► channel + CPGRAMS suitability + official links
      │
      ▼
generateDraft ──► { subject, simple, formal }  ──►  ReadAloud (TTS)
      │
      ▼
Review + explicit confirmation
      │
      ▼
Official link (new tab)  +  save reference locally (device only)
```

The whole gathering flow lives in `features/grievance/GrievanceFlow.tsx`, a
single client state machine shared by `/speak` and `/form`.

## Provider abstractions

### AIProvider (`services/ai`)
`getAIProvider()` (server-only) selects an implementation from `AI_PROVIDER`:
- **local** (default) — deterministic, offline, cannot hallucinate.
- **anthropic** — real Messages-API client with a hardened system prompt;
  treats user/free text strictly as data (prompt-injection defence); falls back
  to local on any error or missing key.
- **openai / google** — slots that currently degrade to local.

Consumed only by `app/api/ai/route.ts` → **keys never reach the browser**.

### SpeechProvider (`services/speech`)
- **browser** (default) — `useSpeechRecognition` (Web Speech API) and
  `useReadAloud` (SpeechSynthesis), both graceful progressive enhancements.
- A server-backed provider (Google/Azure) can be introduced behind the same
  hook shape without UI changes.

## Internationalisation (`i18n`)

- Flat key→string JSON dictionaries per locale; English is the fallback for any
  missing key, so partial translations degrade gracefully.
- `I18nProvider` exposes `t(key, vars)` with `{var}` interpolation, keeps
  `<html lang/dir>` in sync, and persists the choice.
- Add a language: drop `locales/xx.json`, register it in `i18n/config.ts`, flip
  `ready: true`. No component changes.

## Content management (`config`)

`officialLinks.ts`, `categories.ts`, `states.ts` are the single sources of truth
for official URLs, categories, and locations. Operators update links centrally;
`lastVerified` records the last human check. Phase 2 moves these into the
`Source` / `GovernmentAuthority` tables (`prisma/schema.prisma`).

## Security surface

Security headers in `next.config.mjs` (CSP, HSTS, X-Content-Type-Options,
Referrer-Policy, Permissions-Policy, X-Frame-Options). The AI route validates
and length-caps input and is per-IP rate limited (`lib/rateLimit.ts`). All user
data passes through `security/redact.ts` before logging.

## Roadmap

- **Phase 2** — Prisma/Postgres persistence, object-storage uploads with MIME +
  size validation and malware-scan hook, document OCR, reminders delivery,
  assisted-citizen accounts, service-worker offline caching, more languages.
- **Phase 3** — admin analytics dashboard (aggregated, no raw complaint text),
  richer state-specific authority directory, volunteer ecosystem.
