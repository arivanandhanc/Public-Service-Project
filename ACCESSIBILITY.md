# Accessibility

Target: **WCAG 2.2 AA** principles, with special attention to low digital
literacy, elderly users, and low-end devices.

## Built-in controls (`AccessibilityMenu`)

- **Larger / smaller text** — scales the root font 90%–160% via `--font-scale`.
- **High contrast** — swaps to a black/white/blue high-contrast theme.
- **Reduce animation** — disables transitions/animations; also auto-enabled when
  the OS `prefers-reduced-motion` is set.
- **Simple mode** — flag surfaced app-wide for further simplification.

Preferences persist in `localStorage` and apply via `data-*` attributes on
`<html>` so CSS reacts instantly.

## Structural

- Semantic HTML (`header`, `nav`, `main`, `footer`, `section`, `ol/ul`, `dl`),
  one `<h1>` per screen, logical heading order.
- **Skip link** to `#main`.
- Strong, always-visible focus outlines (`:focus-visible`, 3px).
- Large touch targets (buttons ≥ 48px, primary CTAs ≥ 72px).
- ARIA: `aria-live` on transcript/status, `role="switch"/"tab"/"listbox"`,
  labelled controls, `aria-pressed`/`aria-expanded` on toggles.
- `<html lang>` and `dir` update with the chosen language (RTL ready for Urdu).
- User zoom is **not** disabled (`maximum-scale=5`).

## Voice & audio

- Voice input is an enhancement with typing fallbacks for unsupported browsers
  and denied permissions — voice is never the only path.
- **"Read it to me"** reads the generated grievance aloud in the chosen
  language before the citizen proceeds.

## Errors

Human-readable error boundary (`app/error.tsx`) with retry — never a raw stack
trace or "Error 500".

## Manual test matrix

Keyboard-only navigation; screen reader (NVDA/VoiceOver/TalkBack); 200% browser
zoom; high-contrast + large-text combined; reduced-motion; slow-3G on a low-end
Android profile; each of English/Hindi/Tamil/Kannada; voice denied → typing.
