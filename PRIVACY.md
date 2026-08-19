# Privacy

Plain-language version lives in the app at `/privacy`. This is the developer
reference.

## What we collect

Only what is needed to help prepare a grievance:

- The problem the citizen describes (their own words).
- Location **only** to the extent the citizen chooses to type/share it. GPS is
  never forced.
- Previous-complaint details (where, approximate date, reference, response).
- Optional contact details the citizen chooses to include in the draft.

## Where it lives (MVP)

**On the citizen's device only.** The grievance draft and any saved reference
number are stored in `localStorage` (`lib/storage/localStore.ts`). Nothing is
sent to a JanSeva server. The only outbound step is the citizen opening the
official government portal in a new tab.

Optional AI enhancement (`AI_PROVIDER=anthropic`) sends the grievance text to the
configured provider **server-side** to improve wording — off by default.

## Why

To understand the problem, suggest the appropriate authority, and produce a
clear complaint the citizen can submit themselves.

## Retention & deletion

- Device-local drafts persist until the citizen deletes them.
- `/privacy` offers **"Delete everything on this device"** (`deleteAll()`), and
  each saved item can be deleted individually from `/track`.
- When server storage is enabled (Phase 2), retention will be limited, stated
  explicitly, and deletion honoured server-side.

## Consent

Explicit, un-pre-selected consent is requested before using the microphone or
location (browser permission prompts + in-flow language/location suggestions
that never auto-apply).

## Sensitive data

Citizens are told never to include Aadhaar, bank account numbers, OTPs, or
passwords. `security/redact.ts` additionally scrubs such patterns before any
logging as defence in depth.

## Analytics

Privacy-conscious and **off unless `ANALYTICS_ENDPOINT` is set**. Only event
names (e.g. `voice_started`, `grievance_completed`) may be sent — **never**
complaint text or personal information.
