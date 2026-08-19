# Contributing

## Setup

```bash
npm install
npm run dev
```

Requires Node 18.18+ (tested on Node 20). No keys needed to run.

## Checks before a PR

```bash
npm run typecheck
npm run build
```

Keep the shared JS bundle small — this app targets low-end phones on slow
networks. Avoid heavy dependencies.

## Adding a language

1. Copy `src/i18n/locales/en.json` to `src/i18n/locales/<code>.json` and
   translate the values (keep the keys).
2. Import and register it in `src/i18n/dictionaries.ts`.
3. In `src/i18n/config.ts`, set that locale's `ready: true` (and confirm its
   `speechTag`).

Missing keys automatically fall back to English, so partial translations are
safe to ship.

## Adding an AI provider

1. Implement the `AIProvider` interface (`src/services/ai/types.ts`).
2. Wire it into `getAIProvider()` in `src/services/ai/index.ts`, gated on its
   env key so it degrades to `local` when unavailable.
3. Never import provider modules from client components — keys must stay
   server-side. All AI calls go through `/api/ai`.

## Adding / updating official links

Edit `src/config/officialLinks.ts` only. Every entry must point to a genuine
official government domain and set `lastVerified`. Do not hard-code government
URLs anywhere else.

## Conventions

- Match the surrounding code's style; keep comments purposeful.
- User-facing strings go through `t()` — never hard-code copy in components.
- Treat all uploaded/free-text content as untrusted data, never instructions.
- Never introduce a claim that JanSeva submits to or integrates with government
  systems unless a real, authorised integration exists.
