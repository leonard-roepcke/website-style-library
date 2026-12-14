# Design tokens

All values are CSS variables on `:root`, in two groups:

- **Foundation** (`src/foundation.css`): structure that every project shares. Spacing, type scale,
  radii, control sizes, motion, z-index, layout widths and the font *roles*. No colors.
- **Theme** (`src/themes/*.css`): the brand. Surfaces, inks, lines, accent, status colors,
  shadows and font *families*. A theme may also adjust a structural token (e.g. sharper radii);
  it never styles a component.

**Anything custom must use these tokens.** No raw hex or rgb values, no px font sizes, no spacing
outside the scale. `node build.mjs --check` fails if a raw color appears outside `src/themes/`.

## Colors (theme)

Semantic names: they describe the job, not the hue, so they mean the same in every theme.

| Token | Use |
|---|---|
| `--mn-bg` | Page background |
| `--mn-surface` | Cards, inputs, menus, dialogs |
| `--mn-surface-2` | Subtle fills, tracks, code, muted cards |
| `--mn-ink` | Body text, headings |
| `--mn-muted` | Secondary text (≥ 4.5:1 on bg, surface and surface-2) |
| `--mn-line` | Hairline borders, dividers |
| `--mn-line-strong` | Field borders, outline buttons, hover borders (≥ 3:1 on surface) |
| `--mn-accent` / `--mn-accent-hover` | Primary action, current item, focus, key data |
| `--mn-on-accent` | Text and icons on accent |
| `--mn-success` · `--mn-warning` · `--mn-danger` · `--mn-info` | Status only. Never decoration. |
| `--mn-on-status` | Text on solid status colors |
| `--mn-highlight` | `<mark>` background (search matches) |
| `--mn-shadow-sm` | Tiny lift: switch knob, selected segment |
| `--mn-shadow` | **Only** floating layers: menus, popovers, dialogs, toasts, bottom bar |
| `--mn-backdrop` | Behind modals and drawers |

Derived (computed from the above in the foundation; a theme may override them):
`--mn-accent-soft`, `--mn-success-soft`, `--mn-warning-soft`, `--mn-danger-soft`, `--mn-info-soft`
(tinted backgrounds), `--mn-hover` (quiet hover fill), `--mn-focus` (focus color, defaults to accent),
`--mn-ring` / `--mn-ring-danger` (field focus ring).

Values per theme: see [`src/themes/moss-night.css`](../src/themes/moss-night.css) and
[`src/themes/neutral.css`](../src/themes/neutral.css).

## Type (foundation)

| Token | Value |
|---|---|
| `--mn-font-sans` | Body and UI. Theme sets the family (Moss & Night: Outfit; Neutral: system UI). |
| `--mn-font-display` | Headings, hero, logo. Defaults to `--mn-font-sans`. |
| `--mn-font-mono` | Code, kbd. |
| `--mn-font`, `--mn-mono` | v1 aliases of the above. Still work; prefer the role names. |
| `--mn-fs-xs` … `--mn-fs-4xl` | 13 · 14 · 15 (`md`) · 16 · 18 · 22 · 24–30 · 30–42 · 38–64 px (last three fluid) |
| `--mn-weight-regular/medium/semibold/bold` | 400 · 500 · 600 · 700 |
| `--mn-heading-weight`, `--mn-heading-tracking`, `--mn-display-tracking` | Heading voice; a theme may tune them |
| `--mn-leading`, `--mn-leading-tight` | 1.55 body · 1.12 headings |

**Numbers:** tables, `<time>`, `<output>`, `<kbd>`, number inputs, stat values, prices, deltas, badges,
list end-values, pagination, summaries and chart values use `tabular-nums` automatically.
For any other number that changes (timers, counters) or gets compared, add `.mn-nums`.

## Spacing — `--mn-1` … `--mn-9`
`4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96` px. `--mn-gutter` is the fluid page side padding.

## Shape
`--mn-r-xs 6` · `--mn-r-sm 10` · `--mn-r 14` (default) · `--mn-r-lg 20` · `--mn-pill`.
Borders: `--mn-border 1px` (hairlines), `--mn-border-strong 1.5px` (buttons, fields).
Focus: `--mn-focus-width 2px`, `--mn-focus-offset 2px`.

## Sizes
`--mn-control-h 44` (minimum touch target) · `--mn-control-h-sm 36` · `--mn-control-h-lg 52` · `--mn-field-h 46`.
Layout: `--mn-container 1200` · `-narrow 760` · `-wide 1440` · `--mn-content-max 1280` · `--mn-header-h 64` ·
`--mn-side 248` · `--mn-rail 76`.
Breakpoints are fixed (CSS can't use variables in media queries): **phone < 600 · tablet 600–899 · laptop ≥ 900**.

## Motion
`--mn-fast .15s` · `--mn-med .3s` · `--mn-slow .45s` · `--mn-ease` · `--mn-spin-speed .7s` · `--mn-hold 1.2s`.

With `prefers-reduced-motion: reduce`, `--mn-fast/med/slow` become `0s` — so everything built on
the tokens (yours included) stops moving without a blanket `!important` override. Spinners slow down
instead of stopping (they carry meaning), skeletons stop shimmering, and the hold-to-confirm fill keeps
its real duration because it *is* the feedback.

## Layers
`--mn-z-header 40` · `-nav 45` · `-menu 60` · `-overlay 80` · `-toast 90`.

## Light / dark
- No `data-theme` on `<html>` → follows the system.
- `data-theme="light"` / `"dark"` → forced. `MN.theme.set()` and the theme toggle set it and remember the choice.
- A brand without dark mode: put `data-theme="light"` in the HTML and leave out the toggle. The script respects it.
- Custom CSS works in both modes automatically **if it only uses tokens**.

## Cascade layers
All library CSS sits in `@layer mn.*` (`reset → foundation → theme → base → layout → components → utilities → addons`).
Your own unlayered CSS always wins, whatever its specificity — no `!important` needed.
If your project uses layers too, declare the order once: `@layer mn, app;`.

## Example: a custom (project-specific) component
```css
.app-map-panel {
  background: var(--mn-surface);
  border: var(--mn-border) solid var(--mn-line);
  border-radius: var(--mn-r);
  padding: var(--mn-4);
  color: var(--mn-ink);
  font: var(--mn-weight-regular) var(--mn-fs-sm)/1.5 var(--mn-font-sans);
}
.app-map-panel__pin { background: var(--mn-accent); color: var(--mn-on-accent); }
.app-map-panel__time { font-variant-numeric: tabular-nums; }
```
