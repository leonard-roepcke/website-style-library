# Moss & Night — component library

**A themeable component library for websites and apps.** Plain CSS in cascade layers and one small
script, no dependencies, light and dark mode, phone → tablet → laptop. The structure (spacing, sizes,
motion, components) is shared; colors and fonts come from a theme, so a company can use the backbone
with its own brand.

**Live docs & templates:** https://leonard-roepcke.github.io/website-style-library/

| Theme | Light | Dark | Type |
|---|---|---|---|
| `moss-night` (default) | Warm paper `#f3efe6` · moss `#5a6b3a` | Deep blue `#1a1b26` · light moss `#a3b57e` | Outfit (self-hosted), 14px corners |
| `neutral` | Cool grey `#f6f7f9` · blue `#2453c2` | `#111317` · `#8daeff` | System UI, 8px corners |
| your company | [`dist/themes/_template.css`](dist/themes/_template.css) | | |

---

## Use it in a project

**1. Add two tags to `<head>`** (pinned — see [versioning](docs/versioning.md)):
```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/leonard-roepcke/website-style-library@2.0.0/dist/moss-night.css">
<script src="https://cdn.jsdelivr.net/gh/leonard-roepcke/website-style-library@2.0.0/dist/moss-night.js"></script>
```
Own brand: `dist/core.css` + your theme file instead of `moss-night.css` ([theming](docs/theming.md)).

**2. Tell the agent** — paste into the project's `CLAUDE.md` / `AGENTS.md`:
```md
## UI
Use the Moss & Night library for ALL styling, pinned to v2.0.0:
https://github.com/leonard-roepcke/website-style-library/tree/v2.0.0
Read its AGENTS.md before writing any UI and follow it strictly.
```

**3. Build** by copying components from [docs/components.md](docs/components.md) or a [template](templates/).

```html
<div class="mn-card mn-stat">
  <span class="mn-stat__label">Focus today</span>
  <span class="mn-stat__value">2 h 15</span>
  <span class="mn-stat__delta mn-stat__delta--up">+20 min</span>
</div>
<button class="mn-btn" onclick="MN.toast('Saved')">Save</button>
```

---

## What's inside

| | |
|---|---|
| **Layout** | container, sections, stack, row, grid, split, show/hide per screen size, app shell (sidebar → icon rail → bottom bar) |
| **Buttons** | primary, secondary, ghost, danger, icon buttons, loading, success, hold to confirm |
| **Forms** | inputs, select, textarea, validation + errors, checkbox, radio, switch, light/dark toggle, segmented, range, one-time code, file drop zone, search with shortcut, option cards, settings rows |
| **Surfaces** | cards, stat tiles + sparklines, profile, avatar, empty state, badges, alerts, tooltips |
| **Data** | divided lists, removable chips, tables that become rows on phones, bar charts, progress, skeletons, accordion |
| **Navigation** | skip link, website header + phone drawer, footer, tabs, breadcrumb, pagination, step wizard, side nav, bottom bar |
| **Overlays** | dropdown menus, popovers, modal, drawer, toasts with undo |
| **Business** | pricing with monthly/yearly toggle, plan picker, checkout summary, invoices, cancel plan |
| **Page blocks** | hero, section heads, facts list, features, call to action, media frame, centered auth page |
| **Templates** | [dashboard](templates/dashboard.html) · [landing + pricing](templates/landing.html) · [account & checkout](templates/account.html) · [settings](templates/settings.html) · [404](templates/404.html) |

Not in the core on purpose: gradient/animated text, marker swipes, glows, glass blur. The first two exist
as an opt-in [campaign add-on](src/addons/campaign.css) for the rare page that asks for them.

## Files

```
src/                     ← edit here
  layers.css               cascade layer order
  foundation.css           structure tokens: spacing, type scale, font roles, radii, sizes, motion, z-index
  themes/                  brand tokens: moss-night.css, neutral.css, _template.css
  base.css layout.css utilities.css
  components/              text, buttons, forms, surfaces, data, navigation, overlays, page-blocks
  addons/campaign.css      opt-in marketing effects
build.mjs                ← node build.mjs  (lint + write dist/)
dist/                    ← generated, served by the CDN
  moss-night.css           core + moss-night theme (drop-in)
  neutral.css              core + neutral theme
  core.css                 core only, add a theme after it
  themes/ addons/ fonts/
  moss-night.js            behaviors + icons (hand-written, works with every theme)
AGENTS.md                ← rules for AI agents (read first if you are one)
CLAUDE.md                ← points Claude Code to AGENTS.md + library maintenance rules
llms.txt                 ← short index for AI tools
docs/                    ← components, tokens, theming, javascript, project-setup, versioning, adding-components
templates/               ← full pages built only from library parts
index.html               ← live docs (GitHub Pages)
```

## Principles

1. **Use the library for everything.** Layout helpers can be combined freely.
2. **Tokens, never values.** Custom pieces use `--mn-*` tokens only; the build rejects raw colors in the library.
3. **Structure is shared, brand is a theme.** Components never know which company they're in.
4. **Restraint over decoration.** Hierarchy from type, spacing and surfaces — not effects.
5. **Every page works on every screen, in light and dark, with the keyboard.**

## Versions

Tags follow semver. **Pin `@2.0.0` for anything in production**; `@2` (newest 2.x) is for personal projects.
v1 stays available at `@1.0.0` and is not updated. Details: [docs/versioning.md](docs/versioning.md) ·
changes and migration: [CHANGELOG.md](CHANGELOG.md).

MIT licensed. Outfit font: SIL Open Font License ([dist/fonts/OFL.txt](dist/fonts/OFL.txt)).
