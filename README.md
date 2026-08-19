# JanSeva — Independent Citizen Grievance Assistance (India)

> **JanSeva is an independent citizen assistance platform.** It helps people
> understand and prepare a grievance for submission through the appropriate
> **official** government channel (including **CPGRAMS**). **JanSeva is NOT the
> official CPGRAMS website and is not affiliated with the Government of India.**

The product is built around one question:

> **"Can a person with very little digital knowledge raise their problem in under 5 minutes?"**

So the primary experience is: **speak your problem in your own language → we
understand it → we suggest the right authority → we prepare a clear complaint →
you review and hear it read aloud → you continue to the official portal
yourself.**

---

## Quick start

```bash
# Node 18.18+ (tested on Node 20)
npm install
npm run dev        # http://localhost:3000
```

No API keys are required. The app runs fully with a **local, deterministic AI
provider** and **browser-native speech** out of the box.

```bash
npm run build      # production build
npm run start      # serve the production build
npm run typecheck  # tsc --noEmit
```

Optional configuration lives in `.env.local` (copy from `.env.example`).

---

## What's implemented (Phase 1 MVP)

- **Homepage** — accessible, mobile-first, all required sections; Speak / Type /
  Track / "I don't know where to complain" CTAs.
- **Internationalisation** — real dictionaries for **English, Hindi, Tamil,
  Kannada**; 13 languages registered; locale stored locally; adding a language
  is one JSON file. Location→language suggestion (never auto-switches).
- **Voice-first** — reusable `VoiceInput` (Web Speech API) with recording
  indicator, live transcript, confirm/edit/retry, and graceful fallbacks
  (unsupported / permission denied → typing). **"Read it to me"** via speech
  synthesis.
- **Grievance flow** — conversational wizard (category → what → where → previous
  complaint → action → contact), **Guidance Engine** (issue classification,
  CPGRAMS-vs-local-body routing, emergency detection), **draft generator**
  (simple + formal), quality check, explicit review/confirm, and official-link
  routing.
- **"Is CPGRAMS right for me?"** decision tool.
- **Emergency protection** — emergency phrasing shows official helpline guidance
  instead of treating it as an ordinary grievance.
- **Privacy Centre**, **Accessibility controls** (larger text, high contrast,
  reduce motion, simple mode), **About/Disclaimer**, **Government Information
  Centre** with official sources, **personal complaint tracker** (device-only).
- **Security** — CSP, HSTS, X-Content-Type-Options, Referrer-Policy,
  Permissions-Policy, per-IP rate limiting on the AI route, input validation,
  privacy-safe redaction (Aadhaar/bank/OTP/phone/email) before logging.
- **Provider abstractions** — `AIProvider` (local/anthropic + slots for
  openai/google) and browser `SpeechProvider`, switchable via env. **API keys
  never reach the browser** — AI calls go through `/api/ai`.
- **PWA manifest** and installability.

## Deliberately deferred (Phase 2/3) — architected, not faked

Database persistence (Prisma schema included), document upload + OCR + malware
scanning, real remote AI/speech keys, admin dashboard, reminders delivery,
service-worker offline caching. Nothing pretends to integrate with government
systems — where no official API exists, we route the citizen to the official
site. See `ARCHITECTURE.md`.

---

## Documentation

| File | Contents |
|------|----------|
| `ARCHITECTURE.md` | Structure, data flow, provider abstractions, roadmap |
| `SECURITY.md` | Threat model, headers, redaction, prompt-injection stance |
| `PRIVACY.md` | What is collected, why, retention, deletion, consent |
| `ACCESSIBILITY.md` | WCAG 2.2 AA approach, controls, testing |
| `CONTRIBUTING.md` | Dev setup, adding a language, adding a provider |
| `.env.example` | All environment variables (with safe defaults) |

## Project layout

```
src/
  app/            Next.js App Router pages + /api/ai route
  components/     Shared UI, header/footer, voice, read-aloud, a11y menu
  features/       grievance flow, guidance engine, draft generator, guide tool
  services/       ai/ (provider abstraction) · speech/ (Web Speech hooks)
  i18n/           config + provider + locale dictionaries
  accessibility/  A11yProvider (text scale, contrast, motion, simple mode)
  security/       redaction / privacy-safe logging
  config/         categories, official links, states (centrally editable)
  lib/            storage (device-local), rate limiting, helpers
  types/          shared domain types
prisma/           Phase-2 data model
```

## Legal & trust

- Clearly labelled **independent** throughout; footer states it is **not** the
  official CPGRAMS website.
- No government seals, party branding, or fake official certificates.
- The AI never invents rules, authorities, reference numbers, or outcomes and
  never submits anything without explicit citizen confirmation.
