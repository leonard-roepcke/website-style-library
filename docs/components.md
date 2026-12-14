# Component reference

Every component with **when to use it** and **markup to copy**. Live versions: open `index.html`
(or the GitHub Pages site) and click "Show code" under any example.

Conventions
- Classes start with `mn-`. Modifiers use `--` (`mn-btn--secondary`). Parts use `__` (`mn-card__head`).
- Behavior is switched on with `data-mn-*` attributes — the script does the rest.
- Icons: `<i data-mn-icon="name"></i>` (list at the bottom).

Contents: [Layout](#layout) · [Text](#text) · [Buttons](#buttons) · [Forms](#forms) · [Surfaces](#surfaces) ·
[Data](#data-display) · [Navigation](#navigation) · [App shell](#app-shell) · [Overlays](#overlays) ·
[Feedback](#feedback) · [Page blocks](#page-blocks) · [Business](#business) · [Icons](#icons)

---

## Layout

Free to combine. Breakpoints: **phone < 600px · tablet 600–899px · laptop ≥ 900px**.

| Class | Use |
|---|---|
| `mn-container` (`--narrow` 760px, `--wide` 1440px) | Centered page width with side padding. Default 1200px. |
| `mn-section` (`--tight`, `--alt`) | Vertical page section. `--alt` = surface background band. |
| `mn-stack` | Vertical list with gap. |
| `mn-row` (`--between`, `--end`, `--center`, `--top`, `--nowrap`) | Horizontal, wraps on small screens. |
| `mn-grid` | Auto-fit grid. Set min column width with `style="--mn-min: 200px"`. |
| `mn-grid--2` / `--3` / `--4` | 1→2 / 1→2→3 / 2→2→4 columns by screen size. |
| `mn-split` (`--top`) | Two columns on laptop, stacked below. Ratio: `style="--mn-split: 2fr 1fr"`. |
| `mn-span-2` | Grid item spanning 2 columns (not on phones). |
| `mn-gap-1` … `mn-gap-8` | Gap for stack/row/grid/split (4, 8, 12, 16, 24, 32, 48, 64px). |
| `mn-spacer` | Pushes following items to the end of a row. |
| `mn-phone-only` · `mn-tablet-up` · `mn-laptop-up` · `mn-below-laptop` | Show/hide by screen size. |
| `mn-muted` `mn-small` `mn-xs` `mn-lead` `mn-center` `mn-nums` `mn-truncate` `mn-accent` `mn-display` `mn-sr-only` | Text helpers. |

```html
<section class="mn-section">
  <div class="mn-container">
    <div class="mn-split" style="--mn-split: 1.5fr 1fr">
      <div class="mn-stack"> … </div>
      <div class="mn-grid mn-grid--2"> … </div>
    </div>
  </div>
</section>
```

---

## Text

Headings `h1`–`h6`, `p`, `a`, `code`, `hr` are styled automatically.

```html
<h1 class="mn-display">Big hero number or title</h1>
<p class="mn-lead">Intro paragraph, larger and muted.</p>

<!-- Plain highlight, e.g. a search match. Flat, no animation. -->
<p>Found in <mark>exercise sheet 7</mark>.</p>

<kbd class="mn-kbd">Ctrl K</kbd>
<pre class="mn-code">code block</pre>
```

Figures in tables, `<time>`, `<output>`, stat values, prices and summaries use tabular figures automatically.
For any other number that changes or gets compared, add `mn-nums`.

**Not in the core:** `mn-mark` (marker swipe) and `mn-gradient-text`. They live in
`dist/addons/campaign.css` and are only for a one-off campaign page that explicitly asks for them —
never in app UI, dashboards, forms or docs.

---

## Buttons

| Class | Use |
|---|---|
| `mn-btn` | **Primary** (solid). One per view. |
| `mn-btn mn-btn--secondary` | Second action (hairline outline). |
| `mn-btn mn-btn--ghost` | Low-key action (no border). |
| `mn-btn mn-btn--danger` | Destructive, solid. |
| `mn-btn mn-btn--secondary mn-btn--danger` | Destructive, outline. |
| `--sm`, `--lg`, `--block` | Size / full width. |
| `mn-icon-btn` (`--bordered`) | Icon-only button. Always add `aria-label`. Optional `<span class="mn-dot"></span>` badge. |
| `mn-btn-group` | Joined buttons. |

```html
<button class="mn-btn">Save changes</button>
<button class="mn-btn mn-btn--secondary">Cancel</button>
<a class="mn-btn mn-btn--lg" href="#">Continue<i data-mn-icon="arrow-right"></i></a>
<button class="mn-icon-btn" aria-label="Edit"><i data-mn-icon="edit"></i></button>
```

**Loading → success morph** (use after every async save):
```js
MN.busy(btn);                 // spinner
await save();
MN.success(btn);              // morphs into a ✓, resets after 2.2s
```
`data-mn-morph` on a button morphs it on click (for simple non-async cases).

**Hold to confirm** (quick destructive actions):
```html
<button class="mn-btn mn-btn--secondary mn-btn--danger" data-mn-hold data-mn-hold-done="Deleted" id="del">Hold to delete</button>
<script>del.addEventListener("mn:confirm", () => { /* do it */ });</script>
```
`data-mn-hold="2000"` changes the hold time (ms). Works with mouse, touch and keyboard (hold Space/Enter).

---

## Forms

### Field
```html
<form class="mn-form" data-mn-validate="prevent">
  <div class="mn-form__row">                      <!-- side by side, stacks on phones -->
    <div class="mn-field">
      <label class="mn-label" for="name">Name</label>
      <input class="mn-input" id="name" name="name" required data-mn-error="Please enter your name.">
      <p class="mn-hint">Shown to your team.</p>
      <p class="mn-error"></p>
    </div>
    <div class="mn-field">
      <label class="mn-label" for="mail">Email <span class="mn-optional">(optional)</span></label>
      <input class="mn-input" type="email" id="mail" name="email">
      <p class="mn-error"></p>
    </div>
  </div>
  <div class="mn-field"><label class="mn-label" for="c">Course</label>
    <select class="mn-select" id="c"><option>PK1</option></select></div>
  <div class="mn-field"><label class="mn-label" for="n">Notes</label>
    <textarea class="mn-textarea" id="n"></textarea></div>
  <div class="mn-row mn-row--end"><button class="mn-btn" type="submit">Save</button></div>
</form>
```
- `data-mn-validate` uses normal HTML rules (`required`, `type=email`, `minlength`, `pattern`…), shows the
  message from `data-mn-error` (or the browser's) in `.mn-error`, and fires `mn:valid` when everything passes.
  `data-mn-validate="prevent"` also stops the normal page submit (for JS-handled forms).
- Server error on a field: `MN.setError(input, "Email already used")`; clear with `MN.setError(input, "")`.
- Input types: `text, email, password, number, date, time, search, tel, url` all use `mn-input`.
- Input + button: `<div class="mn-input-group"><input class="mn-input"><button class="mn-btn mn-btn--secondary">Apply</button></div>`
- Group of choices with a title: `<fieldset class="mn-fieldset"><legend>…</legend>…</fieldset>`

### Checkbox, radio, switch
```html
<label class="mn-choice"><input class="mn-check" type="checkbox" checked>Remember me</label>
<label class="mn-choice"><input class="mn-radio" type="radio" name="p" checked>Monthly</label>
<label class="mn-choice"><input class="mn-switch" type="checkbox" role="switch">Notifications</label>
```
`mn-choice--top` aligns the box to the first line of long labels.

### Theme toggle (light / dark)
```html
<label class="mn-theme-toggle" title="Light / dark">
  <input type="checkbox" data-mn-theme-toggle aria-label="Dark mode">
  <span class="mn-theme-toggle__track"></span>
</label>
```

### Segmented control
```html
<div class="mn-segmented" role="radiogroup" aria-label="View">
  <label><input type="radio" name="view" value="list" checked><span>List</span></label>
  <label><input type="radio" name="view" value="board"><span>Board</span></label>
</div>
```

### Range
```html
<input class="mn-range" type="range" min="0" max="100" value="40" data-mn-output="#vol" aria-label="Volume">
<output id="vol">40</output>
```

### One-time code
```html
<div class="mn-otp" id="otp"><input><input><input><input><input><input></div>
<script>
otp.addEventListener("mn:complete", e => { if (!ok(e.detail.code)) MN.otpError(otp); });
</script>
```
Paste of the full code works; Backspace/arrow keys move between boxes.

### File drop zone
```html
<label class="mn-dropzone">
  <input type="file" multiple accept="image/*">
  <i data-mn-icon="upload"></i>
  <strong>Drop files here</strong>
  <span class="mn-small">or click to browse</span>
</label>
```
Selected files are listed automatically; listen to `mn:files` (`e.detail.files`).

### Search with shortcut
```html
<div class="mn-search">
  <i data-mn-icon="search"></i>
  <input class="mn-input" type="search" placeholder="Search" aria-label="Search" data-mn-shortcut="k">
  <kbd class="mn-kbd"></kbd>   <!-- filled with ⌘K / Ctrl K automatically -->
</div>
```
`data-mn-shortcut="/"` uses the `/` key instead.

### Option cards (plan picker, delivery choice)
```html
<div class="mn-options">
  <label class="mn-option">
    <input class="mn-radio" type="radio" name="plan" value="plus" checked>
    <span class="mn-option__main"><span class="mn-option__title">Plus</span><span class="mn-option__desc">Sync on all devices</span></span>
    <span class="mn-option__end">€4 / mo</span>
  </label>
</div>
```

### Settings row
```html
<div class="mn-setting">
  <div class="mn-setting__text"><div class="mn-setting__title">Morning plan</div><div class="mn-setting__desc">A nudge each morning.</div></div>
  <input class="mn-switch" type="checkbox" role="switch" aria-label="Morning plan">
</div>
```

---

## Surfaces

### Card
```html
<div class="mn-card">
  <div class="mn-card__head"><h3>Title</h3><a class="mn-small" href="#">See all</a></div>
  …content…
  <div class="mn-card__foot"><button class="mn-btn mn-btn--secondary">Cancel</button><button class="mn-btn">Save</button></div>
</div>
```
Variants: `mn-card--flush` (no padding), `mn-card--muted` (subtle fill), `mn-card--interactive` or `<a class="mn-card">` (clickable).

### Stat tile
```html
<div class="mn-card mn-stat">
  <span class="mn-stat__label">Focus today</span>
  <span class="mn-stat__value">2 h 15</span>
  <span class="mn-stat__delta mn-stat__delta--up">+20 min</span>   <!-- --up / --down / plain -->
  <div data-mn-spark="3,5,4,7,6,9"></div>                          <!-- optional sparkline -->
</div>
```

### Profile
```html
<div class="mn-card mn-profile">                 <!-- add mn-profile--row for the horizontal version -->
  <span class="mn-avatar mn-avatar--lg">SW</span>
  <span class="mn-profile__name">Sam Weber</span>
  <span class="mn-profile__meta">Informatik · Konstanz</span>
  <div class="mn-row"><button class="mn-btn mn-btn--secondary mn-btn--sm">Message</button></div>
</div>
```

### Avatar
`<span class="mn-avatar">SW</span>` (neutral) · sizes `--sm` `--lg` `--xl` · `--soft` (tinted) · `--accent` (solid) · with photo: `<span class="mn-avatar"><img src="…" alt=""></span>` · stacked: wrap in `mn-avatar-group`.

### Empty state
```html
<div class="mn-empty">
  <div class="mn-empty__icon"><i data-mn-icon="inbox"></i></div>
  <p class="mn-empty__title">Nothing yet</p>
  <p>Your tasks will show up here.</p>
  <button class="mn-btn mn-btn--sm">Add task</button>
</div>
```

### Badge
`<span class="mn-badge">Default</span>` · `--accent` `--soft` `--success` `--warning` `--danger` `--info` · add `--dot` for a status dot.

### Alert (inline message that stays)
```html
<div class="mn-alert mn-alert--danger"><i data-mn-icon="alert"></i><div><strong>Payment failed</strong>Check your card details.</div></div>
```
Types: default (info), `--success`, `--warning`, `--danger`.

### Tooltip
`<button class="mn-icon-btn" data-mn-tooltip="Share" aria-label="Share">…</button>` · `data-mn-tooltip-pos="bottom"`.

---

## Data display

### Divided list
```html
<ul class="mn-list">
  <li>
    <input class="mn-check" type="checkbox" aria-label="Done">           <!-- optional, strikes title through -->
    <span class="mn-avatar mn-avatar--soft mn-avatar--sm"><i data-mn-icon="book"></i></span>  <!-- optional -->
    <div class="mn-list__main"><div class="mn-list__title">PK1 sheet 7</div><div class="mn-list__meta">Uni · 14:00</div></div>
    <span class="mn-list__end">Mon</span>
  </li>
</ul>
```
Clickable rows: `<ul class="mn-list mn-list--links"><li><a href="#">…</a></li></ul>`.

### Removable chips
```html
<div class="mn-chips">
  <span class="mn-chip" data-value="uni">Uni<button class="mn-chip__remove" aria-label="Remove Uni">×</button></span>
  <span class="mn-chip mn-chip--accent">Active</span>
</div>
```
Removing fires `mn:remove` (`e.detail.value`).

### Table
```html
<div class="mn-table-wrap">
  <table class="mn-table mn-table--stack">     <!-- --stack: rows become cards on phones -->
    <thead><tr><th>Date</th><th class="mn-num">Amount</th><th>Status</th></tr></thead>
    <tbody><tr><td>14 Dec</td><td class="mn-num">€4.00</td><td><span class="mn-badge mn-badge--success">Paid</span></td></tr></tbody>
  </table>
</div>
```
Without `--stack` the table scrolls sideways inside its wrapper on small screens (use for wide data).

### Charts
```html
<!-- vertical bars: --mn-v = height in %, data-label below, data-value on top (optional) -->
<div class="mn-bars" style="--mn-h: 160px" role="img" aria-label="Focus hours per day">
  <div class="mn-bars__bar" style="--mn-v:60%" data-label="Mon"></div>
  <div class="mn-bars__bar is-current" style="--mn-v:85%" data-label="Tue" data-value="3.1"></div>
</div>

<!-- horizontal bars -->
<div class="mn-hbars">
  <div class="mn-hbars__row"><span>Books</span><div class="mn-hbars__track"><span style="--mn-v:58%"></span></div><span class="mn-hbars__value">7/12</span></div>
</div>

<!-- progress -->
<div class="mn-progress" role="progressbar" aria-valuenow="65" aria-valuemin="0" aria-valuemax="100"><span style="--mn-v:65%"></span></div>

<!-- sparkline -->
<div data-mn-spark="3,5,4,7,6,9"></div>
```
For complex charts (axes, tooltips, many series) build under rule 5 of AGENTS.md using tokens.

### Accordion / FAQ
```html
<details class="mn-accordion" open><summary>Is it free?</summary><p>Yes.</p></details>
<details class="mn-accordion"><summary>Does it work offline?</summary><p>Yes.</p></details>
```

---

## Navigation

### Website header
See the skeleton in AGENTS.md. Parts: `mn-header` › `mn-container mn-header__inner` › `mn-logo`, `mn-header__nav`
(shown on laptop), `mn-header__actions`, `mn-header__menu` (shown below laptop, opens the drawer).

### Footer
```html
<footer class="mn-footer"><div class="mn-container">
  <div class="mn-footer__grid">
    <div><span class="mn-logo">Name</span><p>One line about it.</p></div>
    <div><h4>Product</h4><ul><li><a href="#">Features</a></li></ul></div>
  </div>
  <div class="mn-footer__bottom"><span>© 2026 Name</span><span><a href="#">Privacy</a></span></div>
</div></footer>
```

### Tabs (sliding underline)
```html
<div class="mn-tabs" data-mn-tabs>
  <div class="mn-tabs__list" role="tablist">
    <button role="tab" aria-selected="true" aria-controls="t1">Overview</button>
    <button role="tab" aria-controls="t2">Activity</button>
  </div>
  <div id="t1">…</div>
  <div id="t2" hidden>…</div>
</div>
```
Arrow keys switch tabs. Fires `mn:tab`.

### Breadcrumb (chevrons)
```html
<nav class="mn-breadcrumb" aria-label="Breadcrumb"><ol>
  <li><a href="#">Workspace</a></li><li><a href="#">Uni</a></li><li><span aria-current="page">DML</span></li>
</ol></nav>
```

### Pagination
```html
<nav class="mn-pagination" aria-label="Pages">
  <a href="#" aria-label="Previous"><i data-mn-icon="chevron-left"></i></a>
  <a href="#" aria-current="page">1</a><a href="#">2</a><span>…</span><a href="#">8</a>
  <a href="#" aria-label="Next"><i data-mn-icon="chevron-right"></i></a>
</nav>
```

### Step wizard (segmented bar)
```html
<form data-mn-steps>
  <div class="mn-steps__bar"></div>            <!-- segments are generated -->
  <p class="mn-steps__label"></p>              <!-- "Step 1 of 3 · Account" -->
  <div data-mn-step="Account"> …fields… </div>
  <div data-mn-step="Plan" hidden> … </div>
  <div data-mn-step="Payment" hidden> … </div>
  <div class="mn-steps__nav">
    <button class="mn-btn mn-btn--ghost" type="button" data-mn-prev>Back</button>
    <button class="mn-btn" type="button" data-mn-next data-mn-finish-text="Create account">Continue</button>
  </div>
</form>
```
Next validates the fields of the current step first. Last step fires `mn:finish`. Jump: `el.mnSteps.go(2)`.
Static progress only: `<div class="mn-steps__bar"><i class="is-done"></i><i></i><i></i></div>`.

### Side nav
```html
<nav class="mn-sidenav">
  <a href="#" aria-current="page"><i data-mn-icon="home"></i><span class="mn-sidenav__label">Today</span></a>
  <p class="mn-sidenav__title">Spaces</p>
  <a href="#"><i data-mn-icon="book"></i><span class="mn-sidenav__label">Uni</span></a>
</nav>
```

### Bottom bar (phones)
```html
<nav class="mn-bottombar" aria-label="Main">
  <a href="#" aria-current="page"><i data-mn-icon="home"></i>Home</a>
  <a href="#"><i data-mn-icon="calendar"></i>Plan</a>
</nav>
```
Inside `mn-app` it hides itself on tablet/laptop. Outside an app add `mn-bottombar--phone` for the same behavior.
Max 5 items.

---

## App shell

```html
<div class="mn-app">
  <aside class="mn-app__side">
    <a class="mn-logo" href="#"><span class="mn-logo__mark"><i data-mn-icon="leaf"></i></span><span class="mn-logo__text">Name</span></a>
    <nav class="mn-sidenav" aria-label="Main">
      <a href="#" aria-current="page" data-mn-tooltip="Today"><i data-mn-icon="home"></i><span class="mn-sidenav__label">Today</span></a>
    </nav>
    <div class="mn-app__side-foot"><nav class="mn-sidenav">…settings…</nav></div>
  </aside>
  <div class="mn-app__main">
    <header class="mn-app__top">
      <a class="mn-logo mn-phone-only" href="#"><span class="mn-logo__mark"><i data-mn-icon="leaf"></i></span></a>
      <h1>Today</h1><span class="mn-spacer"></span>
      …search (mn-laptop-up), theme toggle, menus…
    </header>
    <main class="mn-app__content"> … </main>
  </div>
  <nav class="mn-bottombar" aria-label="Main"> … </nav>
</div>
```
Always keep the `<span class="mn-sidenav__label">` text: on the tablet rail it is hidden visually but it is
still the link's accessible name. `data-mn-tooltip` is only a visual hint.
`mn-side-only` hides an element in the tablet icon rail.

---

## Overlays

### Dropdown menu
```html
<div class="mn-menu mn-menu--end" data-mn-menu>          <!-- --end: align right, --up: open upwards -->
  <button class="mn-icon-btn" aria-label="Options"><i data-mn-icon="more"></i></button>
  <div class="mn-menu__list" role="menu">
    <p class="mn-menu__head">Signed in as sam.weber@example.com</p>
    <button class="mn-menu__item" role="menuitem"><i data-mn-icon="edit"></i>Rename</button>
    <div class="mn-menu__sep"></div>
    <button class="mn-menu__item mn-menu__item--danger" role="menuitem"><i data-mn-icon="trash"></i>Delete</button>
  </div>
</div>
```
Popover with free content: replace `mn-menu__list` with `<div class="mn-popover">…</div>`.

### Modal (centered)
```html
<button class="mn-btn" data-mn-open="#confirm">Archive</button>

<dialog class="mn-modal" id="confirm" aria-labelledby="confirm-t">
  <div class="mn-modal__box">
    <div class="mn-modal__head"><h2 id="confirm-t">Archive project?</h2>
      <button class="mn-icon-btn" data-mn-close aria-label="Close"><i data-mn-icon="x"></i></button></div>
    <p class="mn-modal__body">You can restore it any time.</p>
    <div class="mn-modal__foot">
      <button class="mn-btn mn-btn--secondary" data-mn-close>Cancel</button>
      <button class="mn-btn" data-mn-close="ok">Archive</button>
    </div>
  </div>
</dialog>
```
Escape and backdrop click close it. `mn:close` gives `e.target.returnValue` (`"ok"` above).
A form can be the box: `<form class="mn-modal__box mn-form" data-mn-validate="prevent">`. Wider: `mn-modal--wide`.

### Drawer (phone menu)
```html
<dialog class="mn-drawer" id="menu" aria-label="Menu">
  <div class="mn-drawer__box">
    <div class="mn-drawer__head"><span class="mn-logo">Name</span><button class="mn-icon-btn" data-mn-close aria-label="Close menu"><i data-mn-icon="x"></i></button></div>
    <nav class="mn-drawer__nav"><a href="#" aria-current="page">Home</a><a href="#">About</a></nav>
  </div>
</dialog>
```

---

## Feedback

- **Toast:** `MN.toast("Saved")`, `MN.toast("Deleted", { action: "Undo", onAction: restore })`, `{ type: "success" | "danger" | "warning" }`.
- **Skeleton:** `<span class="mn-skeleton mn-skeleton--title"></span>` · `--text` · `--short` · `--circle` · `--block`. Plain `mn-skeleton` = 14px line; set custom height inline.
- **Spinner (rare — prefer skeletons):** `<span class="mn-spinner"></span>`.
- **Button loading/success:** see Buttons.
- **Field errors / alerts:** see Forms / Surfaces.

---

## Page blocks

```html
<!-- hero -->
<section class="mn-container mn-hero">            <!-- mn-hero--center for centered -->
  <span class="mn-eyebrow">Weekly planner for students</span>     <!-- optional: what it is, plainly -->
  <h1 class="mn-hero__title">Lectures, shifts and training in one week view</h1>
  <p class="mn-hero__lead">What it does, for whom, and one concrete detail. No slogans.</p>
  <div class="mn-row"><a class="mn-btn mn-btn--lg" href="#">Create account</a><a class="mn-btn mn-btn--secondary mn-btn--lg" href="#">Open the demo</a></div>
</section>

<!-- section heading -->
<div class="mn-section__head"><h2>Pricing</h2><p>Prices include VAT.</p></div>

<!-- what the product does: facts list (preferred over icon-card grids) -->
<dl class="mn-facts">
  <div><dt>Timetable import</dt><dd>Reads any .ics link every six hours. Never writes back.</dd></div>
  <div><dt>Export</dt><dd>CSV and .ics from Settings → Data.</dd></div>
</dl>

<!-- feature (when a grid really fits; icon optional, shown in muted ink) -->
<div class="mn-feature"><h3>Offline</h3><p>Changes sync when the device is online again.</p></div>

<!-- call to action: bordered by default; mn-cta--accent for at most one loud block per page -->
<div class="mn-cta"><h2>Try it with your own data</h2><p>The free plan has no time limit.</p><div class="mn-row"><a class="mn-btn" href="#">Create account</a><a class="mn-btn mn-btn--secondary" href="#">Contact sales</a></div></div>

<!-- image / screenshot frame -->
<div class="mn-media"><img src="…" alt="…"></div>

<!-- centered page (login, error) -->
<main class="mn-center-page"><div class="mn-card">…</div></main>
```

---

## Business

### Pricing cards + monthly/yearly toggle
```html
<section data-mn-billing-scope>
  <div class="mn-segmented" data-mn-billing role="radiogroup" aria-label="Billing period">
    <label><input type="radio" name="billing" value="monthly" checked><span>Monthly</span></label>
    <label><input type="radio" name="billing" value="yearly"><span>Yearly</span></label>
  </div>
  <div class="mn-grid mn-grid--3">
    <div class="mn-card mn-price mn-price--featured">
      <span class="mn-badge mn-badge--accent">Recommended</span>
      <span class="mn-price__name">Plus</span>
      <span class="mn-price__amount"><span data-mn-monthly="€4" data-mn-yearly="€40">€4</span><span class="mn-price__period" data-mn-monthly=" / month" data-mn-yearly=" / year"> / month</span></span>
      <span class="mn-price__desc">Who it's for.</span>
      <ul class="mn-price__list"><li>Included</li><li class="is-off">Not included</li></ul>
      <a class="mn-btn mn-btn--block" href="#">Choose Plus</a>
    </div>
  </div>
</section>
```
Any element with `data-mn-monthly` / `data-mn-yearly` inside the scope switches its text.

### Plan picker → option cards (Forms) · Checkout summary
```html
<div class="mn-summary">
  <div class="mn-summary__row"><span>Plus · monthly</span><span>€4.00</span></div>
  <div class="mn-summary__row"><span>VAT (included)</span><span>€0.64</span></div>
  <div class="mn-summary__row mn-summary__row--total"><span>Due today</span><span>€4.00</span></div>
</div>
```
Payment form, invoices table, cancel plan (hold to confirm) and delete account (modal): see
`templates/account.html` and `templates/settings.html`.

---

## Icons

`<i data-mn-icon="NAME"></i>` — inherits text color and size (1.25em). Add `aria-label` if the icon alone carries meaning.

```
home calendar chart user users settings search plus minus check x
chevron-right chevron-left chevron-down chevron-up arrow-right arrow-left arrow-up-right
menu sun moon bell upload download file folder trash edit more logout lock mail card receipt
star heart clock filter external info alert check-circle leaf grid list copy eye globe zap
shield book inbox sparkle target phone laptop code layers dumbbell coffee refresh
```
`MN.icons` returns the list at runtime. Icons label things; they are not decoration. Don't use `sparkle` or `zap`
to mean "smart" or "fast". Need another icon? Ask the owner — it gets added to the set.
