# AGENTS.md — rules for AI agents building with Moss & Night

You are building UI for a project that uses **Moss & Night** (this repo). The owner has already
made every styling decision. Your job is to **pick and arrange components**, not to design.

If you only read one section, read **The rules**.

---

## The rules

1. **All UI comes from this library.** Use the components in [`docs/components.md`](docs/components.md).
   Copy their markup exactly — class names, structure, `data-mn-*` attributes, ARIA.
2. **Layout is free.** Arrange components with the layout helpers (`mn-container`, `mn-section`,
   `mn-stack`, `mn-row`, `mn-grid`, `mn-split`, `mn-gap-*`, show/hide helpers). Combine them however the page needs.
3. **Never invent styling.** No hard-coded colors, fonts, font sizes, spacing, radius or shadows.
   Never add another UI kit or CSS framework (Tailwind, Bootstrap, MUI, Chakra, DaisyUI, shadcn…)
   unless the owner explicitly asks for it in this project.
4. **Don't restyle library classes.** Don't override `.mn-*` rules or add inline styles that change
   how a component looks. Inline styles are only OK for layout values (`max-width`, `--mn-split`,
   `--mn-min`, `--mn-v` for chart values, `grid-column`…).
5. **Specialized things may be built** when the library has nothing for them and it makes sense
   (a map, a code editor, a canvas, a complex chart, a kanban board…). When you do:
   - give your classes your own prefix (e.g. `app-`), never `mn-`;
   - use **only tokens** (`var(--mn-…)`) for every color, size, space, radius and shadow;
   - follow the look: hairline borders (`1px solid var(--mn-line)`), `var(--mn-r)` corners,
     `var(--mn-surface)` cards on `var(--mn-bg)`, Outfit, accent only for the main action / active state;
   - make it work in **day and night**, on **phone, tablet and laptop**, and with the **keyboard**;
   - tell the owner what you built and suggest adding it to the library if it could be reused.
6. **Every page must work on every screen and in both themes.** Check at roughly 390px (phone),
   820px (tablet) and 1366px (laptop), in light and dark.
7. **When unsure which component fits, use the closest existing one** rather than building a new one.

---

## Install (two lines in `<head>`)

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/leonard-roepcke/website-style-library@1/dist/moss-night.css">
<script src="https://cdn.jsdelivr.net/gh/leonard-roepcke/website-style-library@1/dist/moss-night.js"></script>
```

- Load the script **in `<head>` without `defer`** — it sets day/night before the page paints (no flash).
  It initialises components itself when the page is ready and also picks up elements added later
  (React, Vue, Svelte, htmx… all fine).
- Always include `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`.
- Offline / no CDN: copy `dist/moss-night.css` and `dist/moss-night.js` into the project and link them locally.

---

## Page skeletons

### Website page (landing, marketing, docs, blog)

```html
<body>
  <header class="mn-header">
    <div class="mn-container mn-header__inner">
      <a class="mn-logo" href="/"><span class="mn-logo__mark"><i data-mn-icon="leaf"></i></span>Name</a>
      <nav class="mn-header__nav" aria-label="Main"><a href="#" aria-current="page">Home</a><a href="#">About</a></nav>
      <div class="mn-header__actions">
        <label class="mn-theme-toggle" title="Day / night"><input type="checkbox" data-mn-theme-toggle aria-label="Night mode"><span class="mn-theme-toggle__track"></span></label>
        <a class="mn-btn mn-tablet-up" href="#">Main action</a>
        <button class="mn-icon-btn mn-header__menu" data-mn-open="#menu" aria-label="Open menu"><i data-mn-icon="menu"></i></button>
      </div>
    </div>
  </header>
  <dialog class="mn-drawer" id="menu" aria-label="Menu"> … see components.md › Drawer … </dialog>
  <main>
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

The shell switches by itself: **sidebar** on laptop → **icon rail** on tablet (labels hidden,
give links `data-mn-tooltip`) → **floating bottom bar** on phone. Mark the current page with `aria-current="page"`.

Full working examples: [`templates/`](templates/) — dashboard, landing, account/checkout, settings, 404.

---

## Design decisions (follow them, don't re-decide them)

| Topic | Decision |
|---|---|
| Font | **Outfit only.** Headings 600, body 400. Numbers use `mn-nums` / tabular figures. |
| Colors | Day: warm paper + moss green. Night: deep blue-black + light moss. Use tokens only. |
| Accent | Only for: the primary button, active nav item, focus rings, key numbers/charts. Not for decoration. |
| Buttons | One primary (`mn-btn`) per view or form. Second action: `mn-btn--secondary` (hairline outline). Low-key: `mn-btn--ghost`. |
| Surfaces | Cards = `mn-card` (hairline border, no shadow). Shadows only on floating things (menus, modals, toasts, bottom bar). |
| Corners | `--mn-r` (14px) everywhere; pills only for chips, badges, search. |
| Saving | Show `MN.busy(btn)` while working, then `MN.success(btn)` (button morphs into a check). |
| Destructive | Use **hold to confirm** (`data-mn-hold`) for quick ones, a **modal** for permanent ones. Never a plain click. |
| Feedback | Confirmations → **toast** (`MN.toast`). Problems the user must fix → field errors or `mn-alert`. |
| Loading | Content that takes > 300 ms → **skeleton** (`mn-skeleton`), not a spinner. |
| Empty lists | Always show an **empty state** (`mn-empty`) with one helpful action. |
| Tabs | Sliding underline tabs (`data-mn-tabs`). |
| Wizards | Segmented step bar (`data-mn-steps`). |
| Text accents | Marker highlight (`mn-mark`) for 1–3 key words per page; slow gradient text (`mn-gradient-text`) at most once per page. |
| Breadcrumbs | Chevrons (`mn-breadcrumb`). |
| Icons | `<i data-mn-icon="name"></i>` from the built-in set (list in components.md). Don't mix in other icon sets. |
| Copy | Sentence case. Short labels. No ALL CAPS, no emoji in UI. |
| Theme switch | Sun/moon toggle (`mn-theme-toggle`) in the header or app top bar. Default follows the system. |

---

## JavaScript API (`window.MN`)

| Call | What it does |
|---|---|
| `MN.toast(msg, {type, action, onAction, duration})` | Toast bottom-right (bottom on phones). `type`: `success` · `danger` · `warning`. |
| `MN.busy(btn, on = true)` | Loading spinner in a button. `MN.busy(btn, false)` to stop. |
| `MN.success(btn, {reset})` | Morph button into a check (resets after 2.2 s, `reset:false` keeps it). |
| `MN.open('#id')` / `MN.close('#id')` | Open/close a modal or drawer (`<dialog>`). Or use `data-mn-open="#id"` / `data-mn-close`. |
| `MN.otpError(el)` | Shake + clear a one-time-code input. |
| `MN.validate(scope)` | Validate all fields inside an element; shows errors; returns true/false. |
| `MN.setError(input, msg)` | Show/clear a custom field error (e.g. from the server). |
| `MN.theme.set('dark' \| 'light' \| 'auto')`, `MN.theme.toggle()`, `MN.theme.get()` | Day/night. |
| `MN.init(el)` | Initialise components inside `el` (normally automatic). |

Events (bubble, listen with `addEventListener`): `mn:confirm` (hold finished), `mn:valid` (form passed
validation, `detail.data` = FormData), `mn:complete` (OTP filled, `detail.code`), `mn:finish` / `mn:step`
(wizard), `mn:tab`, `mn:remove` (chip), `mn:files` (drop zone), `mn:billing`, `mn:open` / `mn:close`, `mn:theme`.

Details: [`docs/javascript.md`](docs/javascript.md).

### React / JSX notes
- Use `className`, keep every `data-mn-*` and `aria-*` attribute as written.
- Custom events aren't JSX props: attach them in an effect — `ref.current.addEventListener('mn:valid', fn)`.
- `<input class="mn-check">` checkboxes etc. are normal inputs — control them as usual.
- For forms with `data-mn-validate`, handle the `mn:valid` event (or call `MN.validate(form)` in your own submit handler).

---

## Missing something?

1. Check [`docs/components.md`](docs/components.md) and the templates again — most needs are covered by combining parts.
2. If it's general-purpose (a date range picker, a stepper input, a kanban card…), **ask the owner whether it
   should be added to the library** — then add it following [`docs/adding-components.md`](docs/adding-components.md).
3. If it's specific to this one project, build it under rule 5 above.

## Done checklist
- [ ] Only `mn-*` components + layout helpers (+ rule-5 parts that use tokens only)
- [ ] One primary button per view
- [ ] Works at 390 / 820 / 1366 px, no sideways scrolling
- [ ] Looks right in day **and** night
- [ ] Keyboard: everything reachable with Tab, focus visible
- [ ] Empty, loading and error states exist where data is involved
