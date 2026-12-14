# Changelog

## 2.0.0 — 2026-12-14

Restructure for long-term use across personal projects and company sites. `@1` users are not
affected: v1 stays at `@1.0.0`.

### Architecture
- CSS now lives in `src/` and is built by `build.mjs` (zero dependencies) into `dist/`.
- All library CSS is in cascade layers `@layer mn.reset, mn.foundation, mn.theme, mn.base, mn.layout,
  mn.components, mn.utilities, mn.addons`. Project CSS outside layers wins without `!important`.
- **Foundation vs theme.** Structure tokens (spacing, type scale, radii, control sizes, motion, z-index,
  layout) are in the foundation; colors, shadows and font families are in a theme.
  Themes: `moss-night` (default) and `neutral`, plus `_template.css` for company themes.
- New bundles: `dist/core.css` (no theme), `dist/neutral.css`, `dist/themes/*.css`.
- The build lints: no raw colors outside themes, every theme defines every color token in both modes,
  script and package versions match. Dark values are written once and copied into the system-preference query.

### Breaking
- `mn-gradient-text` and `mn-mark` removed from the core → `dist/addons/campaign.css` (opt-in, static by
  default; `mn-gradient-text--animate` moves only without reduced motion). `<mark>` is now a flat highlight.
- No more Google Fonts `@import`. Outfit is self-hosted (`dist/fonts/`, OFL). If you copy `dist/` for offline
  use, copy `fonts/` too.
- `mn-feature__icon` no longer draws a tinted tile; icons are small and muted. Prefer the new `mn-facts`.
- `mn-cta` is a bordered surface by default; the old solid accent block is `mn-cta--accent`.
- `mn-avatar` is neutral by default; the old solid look is `mn-avatar--accent`.
- Current item in `mn-sidenav` / `mn-bottombar` uses a soft fill with an accent marker instead of a solid
  accent block. Current page in `mn-pagination` uses ink.
- Header, app top bar and modal backdrop no longer use `backdrop-filter` blur.
- Theme toggle no longer uses fixed sky/sun colors; it is drawn from theme tokens.
- Field borders use `--mn-line-strong` (≥ 3:1 contrast). `--mn-line-strong` and `--mn-muted` are darker in moss-night.
- `MN.success()` and `data-mn-hold-done` no longer replace the button's `innerHTML`; a layer is shown on top.
- `initMark` removed from the script.

### Added
- Font roles `--mn-font-sans`, `--mn-font-display`, `--mn-font-mono` (`--mn-font` / `--mn-mono` remain as aliases).
- Tokens: `--mn-fs-md`, weights, `--mn-heading-*`, `--mn-border-strong`, `--mn-focus(-width/-offset)`,
  `--mn-control-h(-sm/-lg)`, `--mn-field-h`, `--mn-spin-speed`, `--mn-shadow-sm`, `--mn-ring-danger`,
  layout widths, `--mn-header-h`, `--mn-gutter`.
- Tabular figures by default for tables, `<time>`, `<output>`, `<kbd>`, number inputs, stats, prices,
  deltas, badges, list values, pagination, summaries and charts.
- `mn-skip` (skip link), `mn-eyebrow`, `mn-facts`, `mn-flush`.
- `MN.announce()`, `MN.theme.mode()`, `data-mn-persistent` dialogs, `data-mn-otp="alnum"`.
- Forced-colors (Windows High Contrast) support for checks, switches, progress, charts and current items.
- Docs: `docs/theming.md`, `docs/versioning.md`; AGENTS.md "Never" list and stricter rules.

### Fixed
- Reduced motion is token-based instead of a global `!important` override; the hold-to-confirm fill
  keeps its real duration so it still shows progress.
- `:focus-visible` no longer changes the element's border radius.
- Fields and menu items keep a visible focus indicator in forced-colors mode.
- `<select>` chevron follows the theme (was a hard-coded grey SVG).
- Tablet rail: nav labels are visually hidden but stay as accessible names (were `display: none`).
- Stacked tables keep table semantics (explicit roles); scrollable table wrappers are keyboard-reachable.
- Menus: `role="menu"`/`menuitem`, focus first/last item on keyboard open, Home/End, Tab closes,
  Esc returns focus to the trigger.
- Dialogs: labelled by their heading, focus returns to the opener, a drag that ends on the backdrop no longer closes them.
- Toasts pause on hover/focus, close with Esc, danger toasts are `role="alert"`.
- `MN.busy()` blocks Enter/Space and form submit, not only pointer clicks.
- `setError()` keeps the hint in `aria-describedby` instead of overwriting it.
- One-time code: paste into any box, `role="group"` and per-box labels, error is announced.
- Drop zone highlight no longer flickers over child elements.
- Search shortcut uses one document listener (no leak per field).
- Theme choice syncs across tabs; a theme set in the HTML is respected.
- Script header no longer says `defer` (it must not be deferred).

### Migration from 1.x
1. Change `@1` to `@2.0.0` in both URLs.
2. Search your project for `mn-gradient-text` and `mn-mark`. Remove them (recommended) or load
   `dist/addons/campaign.css` after the main CSS.
3. If you relied on the solid accent CTA/avatar, add `mn-cta--accent` / `mn-avatar--accent`.
4. If you copied `dist/` locally, copy the new `fonts/` folder as well.
5. Custom CSS using `--mn-font` / `--mn-mono` keeps working; switch to the role names when convenient.

## 1.0.1 — 2026-12-14 (never tagged — `@1` serves 1.0.0)
- Fix: horizontal bars (`mn-hbars`) share one grid, so all tracks line up.
- Fix: bar charts with `data-value` leave room above the bars for the numbers.

## 1.0.0 — 2026-12-14
First release.
