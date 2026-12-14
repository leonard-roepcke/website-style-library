# Theming: one foundation, many brands

The library is split so a company can use the structure without looking like a copy of anyone else.

```
foundation  →  spacing, sizes, radii, motion, z-index, font ROLES      (shared, rarely touched)
theme       →  colors, shadows, font FAMILIES, optional radius/tracking (one file per brand)
components  →  read tokens only; never know which brand they're in
```

## Files

| File | What it is |
|---|---|
| `dist/moss-night.css` | Core + Moss & Night theme + self-hosted Outfit. The drop-in default. |
| `dist/neutral.css` | Core + Neutral theme (cool greys, blue accent, system font, 8px corners). |
| `dist/core.css` | Core only. **Must** be followed by a theme. |
| `dist/themes/moss-night.css`, `dist/themes/neutral.css` | Themes alone, to load after `core.css`. |
| `dist/themes/_template.css` | Blank theme to copy. |
| `dist/addons/campaign.css` | Optional marketing text effects. Not a theme. |

## Make a company theme

1. Copy `dist/themes/_template.css` into the project, e.g. `public/css/acme-theme.css`.
2. Fill in every color token for light **and** dark (or drop dark — see below).
3. Load it after the core:
   ```html
   <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/leonard-roepcke/website-style-library@2.0.0/dist/core.css">
   <link rel="stylesheet" href="/css/acme-theme.css">
   <script src="https://cdn.jsdelivr.net/gh/leonard-roepcke/website-style-library@2.0.0/dist/moss-night.js"></script>
   ```
4. Check contrast: ink and muted ≥ 4.5:1 on bg, surface and surface-2; on-accent ≥ 4.5:1 on accent;
   line-strong ≥ 3:1 on surface (field borders); every status color ≥ 4.5:1 on surface.
5. Open the docs page and a template with the theme in both modes, at 390 / 820 / 1366 px.

A theme that will live in this repo goes in `src/themes/<name>.css`. The build then produces
`dist/<name>.css` and `dist/themes/<name>.css`, writes the dark block into the system-preference
media query for you, and fails if a color token is missing.

## What a theme may change

| Yes | No |
|---|---|
| All color tokens, shadows, backdrop | Component classes (`.mn-btn { … }`) |
| `--mn-font-sans`, `--mn-font-display`, `--mn-font-mono` | Spacing scale, control heights (touch targets) |
| `--mn-r*` radii, `--mn-heading-weight`, `--mn-heading-tracking`, `--mn-display-tracking` | Motion tokens (reduced motion depends on them) |
| `--mn-focus` (if the accent is too light for a focus ring) | Breakpoints |

If a brand needs a component to look different in a way the tokens can't express, that is a signal
to add a token to the foundation, not to override the component in the theme.

## Fonts

Self-host. `@import` from Google Fonts blocks rendering and sends visitor IPs to Google, which German
courts have ruled a GDPR violation (LG München, 2022). Put `@font-face` rules at the top of the theme
file (outside the layer) pointing at your own `woff2` files, then set the role tokens:

```css
@font-face { font-family: "Acme Sans"; src: url("/fonts/acme-sans.woff2") format("woff2"); font-weight: 100 900; font-display: swap; }
@layer mn.theme { :root { --mn-font-sans: "Acme Sans", system-ui, sans-serif; } }
```

Check that the font has tabular figures (`tnum`). Most UI fonts do. Without them, prices and timers jitter.

## No dark mode

Delete the dark block from the theme, put `<html lang="…" data-theme="light">` in every page and leave
out the theme toggle. The script keeps a theme that is set in the HTML.

## Two brands on one page

Not supported. Tokens live on `:root`. Use separate pages, or an iframe.
