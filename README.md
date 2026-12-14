# Moss & Night — website style library

**One calm style for every website and app I build.** Plain CSS + a small script, no dependencies,
day and night mode, phone → tablet → laptop. You (or your AI) only decide *which components go where* —
every styling decision is already made.

**Live docs & templates:** https://leonard-roepcke.github.io/website-style-library/

| Day | Night |
|---|---|
| Warm paper `#f3efe6` · moss `#5a6b3a` · ink `#2f3a1f` | Deep blue `#1a1b26` · light moss `#a3b57e` · ink `#c0caf5` |

Font: Outfit · corners 14px · hairline borders · solid primary buttons.

---

## Use it in a project

**1. Add two lines to `<head>`:**
```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/leonard-roepcke/website-style-library@1/dist/moss-night.css">
<script src="https://cdn.jsdelivr.net/gh/leonard-roepcke/website-style-library@1/dist/moss-night.js"></script>
```

**2. Tell the AI** — paste this into the project's `CLAUDE.md` / `AGENTS.md`:
```md
## UI
Use the Moss & Night library for ALL styling:
https://github.com/leonard-roepcke/website-style-library
Read its AGENTS.md before writing any UI.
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
| **Buttons** | primary, secondary, ghost, danger, icon buttons, loading, success morph, hold to confirm |
| **Forms** | inputs, select, textarea, validation + errors, checkbox, radio, switch, sun/moon theme toggle, segmented, range, one-time code, file drop zone, search with shortcut, option cards, settings rows |
| **Surfaces** | cards, stat tiles + sparklines, profile, avatar, empty state, badges, alerts, tooltips |
| **Data** | divided lists, removable chips, tables that become cards on phones, bar charts, progress, skeletons, accordion |
| **Navigation** | website header + phone drawer, footer, sliding tabs, breadcrumb, pagination, step wizard, side nav, bottom bar |
| **Overlays** | dropdown menus, popovers, modal, drawer, toasts with undo |
| **Business** | pricing with monthly/yearly toggle, plan picker, checkout summary, invoices, cancel plan |
| **Page blocks** | hero, section heads, features, call to action, media frame, centered auth page |
| **Templates** | [life dashboard](templates/dashboard.html) · [landing + pricing](templates/landing.html) · [account & checkout](templates/account.html) · [settings](templates/settings.html) · [404](templates/404.html) |

## Files

```
dist/moss-night.css     ← the whole style (tokens + components)
dist/moss-night.js      ← behaviors (tabs, menus, dialogs, toasts, forms…) + icons
AGENTS.md               ← rules for AI agents (read this first if you are one)
CLAUDE.md               ← points Claude Code to AGENTS.md
llms.txt                ← short index for AI tools
docs/components.md      ← every component with copy-paste markup
docs/tokens.md          ← colors, spacing, type, radius
docs/javascript.md      ← MN.* API and events
docs/project-setup.md   ← setup for plain HTML, React, Vue, Svelte, offline
docs/adding-components.md ← how the library grows
templates/              ← full pages built only from library parts
index.html              ← live docs (GitHub Pages)
```

## Principles

1. **Use the library for everything.** Layout helpers can be combined freely.
2. **No hard-coded design values.** Custom pieces use the `--mn-*` tokens only.
3. **Specialized things** (maps, editors, complex charts) may be built per project — with tokens, in both themes, on all screens.
4. **Every page works on every screen and in day and night.**

## Versions

Tags follow semver. `@1` on the CDN = newest 1.x (safe updates). Pin an exact version with `@1.0.0`.
Changes are listed in [CHANGELOG.md](CHANGELOG.md).

MIT licensed.
