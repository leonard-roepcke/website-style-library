# AGENTS.md — rules for AI agents building with Moss & Night

You are building UI for a project that uses this library. The styling decisions are already made.
Your job is to **pick and arrange components**, write honest content, and wire up behavior —
not to design, decorate or impress.

Read **The rules** and **Never** in full. They are not suggestions.

---

## The rules

1. **All UI comes from this library.** Use the components in [`docs/components.md`](docs/components.md).
   Copy their markup exactly — class names, structure, `data-mn-*` attributes, ARIA.
2. **Layout is free.** Arrange components with the layout helpers (`mn-container`, `mn-section`,
   `mn-stack`, `mn-row`, `mn-grid`, `mn-split`, `mn-gap-*`, show/hide helpers).
3. **Tokens, never values.** Every color, font, size, space, radius, shadow and duration in your
   own CSS is a `var(--mn-…)` token ([`docs/tokens.md`](docs/tokens.md)).
   - Colors: semantic tokens only (`--mn-ink`, `--mn-muted`, `--mn-surface`, `--mn-line`, `--mn-accent`,
     `--mn-danger`…). No hex, `rgb()`, `hsl()`, named colors, or Tailwind palette classes.
   - Fonts: `--mn-font-sans`, `--mn-font-display`, `--mn-font-mono`. Never name a font family.
   - Inline styles are OK **only** for layout values (`max-width`, `grid-column`, `--mn-split`, `--mn-min`,
     `--mn-v` for chart values, `--mn-h`) and must still use tokens where one exists.
4. **Don't restyle library classes.** No overrides of `.mn-*` rules, no `!important`, no inline styles that
   change how a component looks. If a component doesn't fit, use a different one or follow rule 6.
5. **The theme is the project's, not yours.** Use the theme the project's own instructions name
   (`moss-night`, `neutral`, or a company theme file). Never edit theme tokens to "make it pop".
   Never assume the accent is green — it differs per company.
6. **Specialized things may be built** when the library has nothing for them and the task needs it
   (map, code editor, canvas, complex chart, kanban board…). Then:
   - prefix your classes with the project's prefix (e.g. `app-`), never `mn-`;
   - tokens only (rule 3); hairline borders (`var(--mn-border) solid var(--mn-line)`), `var(--mn-r)` corners,
     `var(--mn-surface)` on `var(--mn-bg)`, shadow only if it floats, accent only for the main action or
     current state;
   - light and dark, phone/tablet/laptop, keyboard, visible focus, reduced motion;
   - tell the owner what you built and whether it should go into the library.
7. **Every page works on every screen, in both modes, with the keyboard.** Check 390 / 820 / 1366 px.
8. **When unsure which component fits, use the closest existing one** rather than inventing one.

---

## Never (unless the owner explicitly asks for it in this project, in writing)

**Decoration**
- Gradient text, gradient headlines, gradient buttons, gradient borders, "shimmer" text.
- Glowing blobs, orbs, mesh/aurora backgrounds, noise textures, grid-pattern hero backgrounds.
- Glassmorphism: `backdrop-filter` blur panels, frosted cards.
- Novelty motion: scroll-triggered reveals, parallax, typewriter text, counters that count up,
  floating/bobbing elements, confetti, tilt-on-hover cards, cursor followers, marquee logos.
- Marker/highlighter swipes behind headline words. (`mn-mark` and `mn-gradient-text` exist only in
  `dist/addons/campaign.css`; using that add-on requires an explicit request.)
- Emoji in UI, ✨ or `sparkle`/`zap` icons to signal "smart"/"fast", icons used purely as ornament.

**Layout clichés**
- Grids of identical icon-on-tinted-tile feature cards ("3 × 2 features"). Prefer `mn-facts` (a definition
  list) or plain prose; use `mn-feature` without icons when a grid genuinely fits.
- Badge confetti: pills on every card, "New"/"Hot"/"AI-powered" labels, stat rows of vanity numbers
  ("10x faster", "99.9%", "1M+ users") that the owner didn't give you.
- Fake social proof: invented logos, testimonials, ratings, user counts, press quotes.
- More than one `mn-cta--accent` block per page; more than one primary button per view.

**Copy**
- Startup filler: "Unlock", "Supercharge", "Seamless", "Effortless", "Revolutionize", "Next-level",
  "Built for the future", "All-in-one", "X, reimagined", "Say goodbye to…", "Then live it."-style slogans.
- Rhetorical hero formulas ("Everything you need, nothing you don't").
- Vague claims. Say what the product does, for whom, with one concrete detail (a number, a format, a limit).
- Title Case Headings, ALL CAPS labels, exclamation marks in UI.

## Do

- **Domain-authentic structure.** A dashboard shows the user's actual data and next action; an invoice
  page looks like an invoice; settings are grouped rows. Model the screen on how the domain works, not on
  a landing-page template.
- **Clarity over impression.** Clear headings, real labels, plain sentences, visible states (empty,
  loading, error, success) for anything that touches data.
- **Restraint.** Hierarchy comes from type size/weight, spacing and the surface/line system — not color.
  The accent marks the primary action and the current item. That's all.
- **Tabular numbers** for prices, totals, timers, stats and table columns (automatic in library components;
  add `mn-nums` elsewhere).
- **Sample content must be plausibly real**, and marked as sample where it could be mistaken for fact
  (prices, legal text, testimonials — or leave testimonials out).

---

## Install (two tags in `<head>`)

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/leonard-roepcke/website-style-library@2.0.0/dist/moss-night.css">
<script src="https://cdn.jsdelivr.net/gh/leonard-roepcke/website-style-library@2.0.0/dist/moss-night.js"></script>
```

- **Pin the exact version** (`@2.0.0`) for company/client/production sites. A floating tag (`@2`) is allowed
  only for the owner's personal projects. Never use `@main` or an unversioned URL. See [`docs/versioning.md`](docs/versioning.md).
- Other bundles: `dist/neutral.css`, or `dist/core.css` + a company theme file. See [`docs/theming.md`](docs/theming.md).
- Load the script **in `<head>` without `defer`/`async`** — it sets light/dark before first paint.
  It initialises components when the page is ready and picks up elements added later (React, Vue, Svelte, htmx…).
- Always include `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`.
- Never add a Google Fonts `<link>`/`@import`. Fonts are self-hosted by the theme.
- Never add another UI kit or CSS framework (Tailwind, Bootstrap, MUI, Chakra, DaisyUI, shadcn…) unless
  the owner explicitly asks. Library CSS sits in `@layer mn.*`; the project's own unlayered CSS already wins.

---

## Page skeletons

### Website page (landing, marketing, docs, blog)

```html
<body>
  <a class="mn-skip" href="#main">Skip to content</a>
  <header class="mn-header">
    <div class="mn-container mn-header__inner">
      <a class="mn-logo" href="/"><span class="mn-logo__mark"><i data-mn-icon="leaf"></i></span>Name</a>
      <nav class="mn-header__nav" aria-label="Main"><a href="/" aria-current="page">Home</a><a href="/about">About</a></nav>
      <div class="mn-header__actions">
        <label class="mn-theme-toggle" title="Light / dark"><input type="checkbox" data-mn-theme-toggle aria-label="Dark mode"><span class="mn-theme-toggle__track"></span></label>
        <a class="mn-btn mn-tablet-up" href="#">Main action</a>
        <button class="mn-icon-btn mn-header__menu" data-mn-open="#menu" aria-label="Open menu"><i data-mn-icon="menu"></i></button>
      </div>
    </div>
  </header>
  <dialog class="mn-drawer" id="menu" aria-label="Menu"> … see components.md › Drawer … </dialog>
  <main id="main">
    <section class="mn-container mn-hero"> … </section>
    <section class="mn-section mn-section--alt"><div class="mn-container"> … </div></section>
  </main>
  <footer class="mn-footer"><div class="mn-container"> … </div></footer>
</body>
```

### App (dashboard, tool, anything with navigation)

```html
<div class="mn-app">
  <aside class="mn-app__side"> logo + .mn-sidenav (+ .mn-app__side-foot) </aside>
  <div class="mn-app__main">
    <header class="mn-app__top"><h1>Page title</h1><span class="mn-spacer"></span> … actions … </header>
    <main class="mn-app__content"> … </main>
  </div>
  <nav class="mn-bottombar" aria-label="Main"> same links as the side nav (max 5) </nav>
</div>
```

The shell switches by itself: **sidebar** on laptop → **icon rail** on tablet → **floating bottom bar** on phone.
Always keep `<span class="mn-sidenav__label">` in side-nav links (it is the accessible name on the rail).
Mark the current page with `aria-current="page"`.

Full working examples: [`templates/`](templates/) — dashboard, landing, account/checkout, settings, 404.

---

## Design decisions (follow them, don't re-decide them)

| Topic | Decision |
|---|---|
| Fonts | Roles, not families: `--mn-font-sans` (UI/body), `--mn-font-display` (headings), `--mn-font-mono`. The theme picks the families. Headings 600, body 400. |
| Numbers | Tabular figures for anything compared or changing (prices, totals, timers, stats, table columns). |
| Colors | Semantic tokens only. The theme decides the palette per brand. |
| Accent | Only: the primary button, the current nav item, focus, key numbers/charts. Never decoration, never large backgrounds. |
| Buttons | One primary (`mn-btn`) per view or form. Second action: `mn-btn--secondary`. Low-key: `mn-btn--ghost`. |
| Surfaces | Cards = `mn-card` (hairline border, no shadow). Shadows only on floating things (menus, modals, toasts, bottom bar). |
| Corners | `--mn-r` everywhere; pills only for chips, badges, search. |
| Focus | Library `:focus-visible` outline everywhere. Never `outline: none` without a visible replacement. |
| Motion | Only functional: state changes, opening/closing, progress. Durations via `--mn-fast/med/slow` (they turn off for reduced motion). |
| Saving | `MN.busy(btn)` while working, then `MN.success(btn)`. |
| Destructive | **Hold to confirm** (`data-mn-hold`) for quick, undoable ones; a **modal** for permanent ones. Never a plain click. |
| Feedback | Confirmations → toast (`MN.toast`). Problems the user must fix → field errors or `mn-alert`. |
| Loading | Content that takes > 300 ms → skeleton (`mn-skeleton`), not a spinner. |
| Empty lists | Always an empty state (`mn-empty`) with one useful action. |
| Feature lists | `mn-facts` (definition list) first; `mn-feature` grid without icons second; icon tiles never. |
| Text emphasis | Plain `<strong>`. `<mark>` only for search matches. No marker swipes or gradient text in core UI. |
| Tabs / wizards / breadcrumbs | `data-mn-tabs` · `data-mn-steps` · `mn-breadcrumb`. |
| Icons | `<i data-mn-icon="name"></i>` from the built-in set. Don't mix in other icon sets. Icons label, they don't decorate. |
| Copy | Sentence case. Short, concrete labels. No emoji, no exclamation marks, no filler. |
| Light/dark | Toggle (`mn-theme-toggle`) in the header or app top bar. Default follows the system. Brands without dark mode set `data-theme="light"` on `<html>` and omit the toggle. |

---

## JavaScript API (`window.MN`)

| Call | What it does |
|---|---|
| `MN.toast(msg, {type, action, onAction, duration})` | Toast. `type`: `success` · `danger` · `warning`. Pauses on hover/focus. |
| `MN.busy(btn, on = true)` | Loading state; blocks repeat clicks/Enter. `MN.busy(btn, false)` to stop. |
| `MN.success(btn, {reset, label})` | Check mark over the button (resets after 2.2 s); `label` is announced. |
| `MN.open('#id')` / `MN.close('#id')` | Modal or drawer (`<dialog>`). Or `data-mn-open="#id"` / `data-mn-close`. |
| `MN.otpError(el, msg?)` | Clear a one-time-code input and announce the problem. |
| `MN.validate(scope)` | Validate fields inside an element; shows errors; returns true/false. |
| `MN.setError(input, msg)` | Show/clear a custom field error (e.g. from the server). |
| `MN.announce(msg)` | Screen-reader message for results that have no visible change. |
| `MN.theme.set('dark' \| 'light' \| 'auto')`, `.toggle()`, `.get()`, `.mode()` | Light/dark. |
| `MN.init(el)` | Initialise components inside `el` (normally automatic). |

Events (bubble): `mn:confirm`, `mn:valid` (`detail.data` = FormData), `mn:complete` (`detail.code`),
`mn:finish` / `mn:step`, `mn:tab`, `mn:remove`, `mn:files`, `mn:billing`, `mn:open` / `mn:close`, `mn:theme`.
Details and keyboard behavior: [`docs/javascript.md`](docs/javascript.md).

### React / JSX notes
- Use `className`, keep every `data-mn-*` and `aria-*` attribute as written.
- Custom events aren't JSX props: attach them in an effect — `ref.current.addEventListener('mn:valid', fn)`.
- For forms with `data-mn-validate`, handle `mn:valid` (or call `MN.validate(form)` in your own submit handler).

---

## Missing something?

1. Check [`docs/components.md`](docs/components.md) and the templates again — most needs are covered by combining parts.
2. If it's general-purpose, **ask the owner whether it should be added to the library**, then follow
   [`docs/adding-components.md`](docs/adding-components.md).
3. If it's specific to this one project, build it under rule 6.

## Done checklist
- [ ] Only `mn-*` components + layout helpers (+ rule-6 parts that use tokens only)
- [ ] `grep` finds no hex/rgb/hsl colors, font-family names or `!important` in project CSS
- [ ] Nothing from the **Never** list; copy is concrete and contains no filler phrases
- [ ] One primary button per view; accent used only for action/current state/key data
- [ ] Numbers that are compared or change use tabular figures
- [ ] Works at 390 / 820 / 1366 px, no sideways scrolling
- [ ] Looks right in light **and** dark (and in the project's own theme, if it has one)
- [ ] Keyboard: everything reachable with Tab, focus always visible, Esc closes overlays
- [ ] Reduced motion: nothing moves that doesn't need to
- [ ] Empty, loading and error states exist where data is involved
- [ ] CDN URL pinned to an exact version for production sites
