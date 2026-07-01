# Maison Dambournet — Brand Style Guide

Maison Dambournet is a French atelier of gourmet salad dressings and condiments.
The brand voice sits between an old-world maison label and a modern direct-to-consumer
marketplace: warm, precise, unhurried — never generic-tech, never twee.

## 1. Wordmark

- File: [`public/brand/wordmark.svg`](../../public/brand/wordmark.svg)
- Set in Fraunces (serif display) with tracked small-caps tagline beneath a thin
  rule, echoing a maison product label.
- **Clear space**: minimum padding around the mark equal to the height of the "M".
- **Minimum size**: 120px wide in digital contexts; do not scale below this or the
  tagline becomes illegible.
- **Backgrounds**: the default mark is ink-on-transparent. Use `--color-cream` or
  white backgrounds. On dark backgrounds, apply the `.wordmark--inverted` treatment
  (swap ink for cream) rather than adding a drop shadow or outline.
- **Don't**: stretch, rotate, recolor to brand accents (olive/mustard), or place on
  busy photography without a scrim.

## 2. Color Palette

Defined as CSS custom properties in `app/globals.css`.

| Token | Hex | Usage |
|---|---|---|
| `--color-cream` | `#f7f2e7` | Primary light background |
| `--color-ink` | `#211c15` | Primary text, wordmark ink |
| `--color-olive` | `#4b5320` | Primary accent — links, active states, primary buttons |
| `--color-olive-dark` | `#333b16` | Olive hover/pressed state |
| `--color-mustard` | `#c98a2c` | Secondary accent — highlights, tags, small CTAs |
| `--color-rust` | `#a8462f` | Rare tertiary accent — sale/urgency only, use sparingly |
| `--color-cream-dark` | `#161310` | Primary dark-mode background |
| `--color-ink-light` | `#f2ece0` | Primary dark-mode text |

Rules:
- Olive is the workhorse accent (buttons, links, focus rings). Mustard is for
  small decorative or tag-like moments. Rust is reserved for genuine urgency
  (e.g. "last bottles") — never for standard UI chrome.
- Maintain at least 4.5:1 contrast for body text against its background token.

## 3. Typography

| Role | Font | Token | Notes |
|---|---|---|---|
| Display / headings | Fraunces (serif, variable) | `--font-display` | Used for `h1`–`h3`, the wordmark, and pull quotes. Set with slightly negative tracking at large sizes. |
| Body / UI | Geist Sans | `--font-sans` | Existing project font — paragraphs, nav, buttons, forms. |
| Numeric / code | Geist Mono | `--font-mono` | Prices, SKUs, timestamps. |

Scale (rem, 1rem = 16px): `0.875` (caption) · `1` (body) · `1.25` (lead) ·
`2` (h3) · `2.75` (h2) · `4` (h1, desktop only — drop to `2.75` below 640px).

## 4. Voice & Tone

- Warm and specific over cheerful and generic: describe the dressing, the
  vinegar, the harvest — not "delicious flavor you'll love."
- Sentences are short declaratives, French loanwords used sparingly and only
  where precise (e.g. "vinaigrette", "atelier").
- Never use exclamation points in UI copy; reserve enthusiasm for actual news
  (new product, restock).

## 5. Spacing & Shape Tokens

| Token | Value | Usage |
|---|---|---|
| `--radius-sm` | `6px` | Buttons, inputs, tags |
| `--radius-md` | `14px` | Cards |
| `--radius-lg` | `28px` | Hero panels, feature images |
| `--space-section` | `6rem` | Vertical rhythm between page sections |

## 6. Applied Tokens (implementation reference)

`app/globals.css` exposes the palette above as CSS variables and maps
`--background` / `--foreground` to the cream/ink pair (with the dark-mode
pair under `prefers-color-scheme: dark`). `app/layout.tsx` loads Fraunces
alongside the existing Geist Sans/Mono and exposes it as `--font-display`.
`app/page.tsx` renders the wordmark SVG and uses the olive/mustard tokens
for its accent copy instead of ad-hoc `zinc-*` Tailwind colors.

## 7. Open Follow-ups

- Full component library (buttons, tags, cards) is not yet built — only the
  landing page uses these tokens today. [MAI-3](/MAI/issues/MAI-3) (product
  catalog UI) should consume these same tokens rather than introducing new ones.
- Packaging/print guidelines are out of scope for this pass; this guide covers
  digital/marketplace usage only.
