# Design tokens

All values live as CSS variables on `:root`. **Anything custom must use these** — never raw hex,
px font sizes or random spacing.

## Colors

| Token | Day | Night | Use |
|---|---|---|---|
| `--mn-bg` | `#f3efe6` | `#1a1b26` | Page background |
| `--mn-surface` | `#fffdf8` | `#24283b` | Cards, inputs, menus |
| `--mn-surface-2` | `#ebe6da` | `#1f2231` | Subtle fills, tracks, code |
| `--mn-ink` | `#2f3a1f` | `#c0caf5` | Text |
| `--mn-muted` | `#6b6f5a` | `#8089b3` | Secondary text |
| `--mn-line` | `#ddd5c3` | `#343a5a` | Borders, dividers |
| `--mn-line-strong` | `#c3b9a2` | `#4a5178` | Hover borders, outlines |
| `--mn-accent` | `#5a6b3a` | `#a3b57e` | Primary action, active state |
| `--mn-accent-hover` | `#4a5930` | `#b7c795` | Hover of accent |
| `--mn-on-accent` | `#fffdf8` | `#1a1b26` | Text on accent |
| `--mn-accent-soft` | mix | mix | Tinted backgrounds |
| `--mn-success` / `-soft` | `#3f7d3a` | `#9ece6a` | Done, paid, up |
| `--mn-warning` / `-soft` | `#a86a12` | `#e0af68` | Due, attention |
| `--mn-danger` / `-soft` | `#b4452f` | `#f7768e` | Errors, destructive |
| `--mn-info` / `-soft` | `#33687a` | `#7dcfff` | Neutral info |
| `--mn-on-status` | `#fffdf8` | `#1a1b26` | Text on solid status colors |
| `--mn-highlight` | gold 55% | moss 40% | Marker highlight |
| `--mn-hover` | ink 7% | ink 7% | Hover background for quiet items |
| `--mn-shadow` | soft | deep | **Only** floating layers (menus, modals, toasts) |

## Spacing — `--mn-1` … `--mn-9`
`4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96` px

## Type
Font `--mn-font` (Outfit) · mono `--mn-mono`.
`--mn-fs-xs 13` · `-sm 14` · `-base 16` · `-lg 18` · `-xl 22` · `-2xl 24–30` · `-3xl 30–42` · `-4xl 38–64` (fluid).
Weights: 400 body, 500 labels, 600 headings/buttons, 700 numbers.

## Shape
`--mn-r 14px` (default) · `--mn-r-sm 10px` · `--mn-r-xs 6px` · `--mn-r-lg 20px` · `--mn-pill` · borders `1px`.

## Motion
`--mn-fast .15s` · `--mn-med .3s` · `--mn-slow .45s` · `--mn-ease` · `--mn-hold 1.2s`.
All animation turns off for people who ask for reduced motion.

## Layers
`--mn-z-header 40` · `-nav 45` · `-menu 60` · `-overlay 80` · `-toast 90`.

## Day / night
- No `data-theme` on `<html>` → follows the system.
- `data-theme="light"` / `"dark"` → forced. `MN.theme.set()` and the sun/moon toggle set it and remember the choice.
- Custom CSS automatically works in both modes **if it only uses tokens**.

## Example: a custom (rule-5) component
```css
.app-map-panel {
  background: var(--mn-surface);
  border: var(--mn-border) solid var(--mn-line);
  border-radius: var(--mn-r);
  padding: var(--mn-4);
  color: var(--mn-ink);
  font: 400 var(--mn-fs-sm)/1.5 var(--mn-font);
}
.app-map-panel__pin { background: var(--mn-accent); color: var(--mn-on-accent); }
```
