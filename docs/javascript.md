# JavaScript

`moss-night.js` adds behavior to the components and exposes `window.MN`. No dependencies, ~43 KB unminified (~12 KB gzipped).
It works with every theme — the file name is historical.

- Load it in `<head>` **without** `defer` or `async`. It sets light/dark before first paint (no flash), then
  waits for the DOM by itself.
- It initialises every component on load and **watches the page**: elements added later by React, Vue,
  Svelte, htmx or your own code are picked up automatically. `MN.init(el)` forces it.
- It never replaces content it didn't create. Loading and success states are layered on top of the
  button's own children, so framework-rendered buttons keep working.
- Behavior is switched on with attributes: `data-mn-tabs`, `data-mn-menu`, `data-mn-open`, `data-mn-close`,
  `data-mn-hold`, `data-mn-morph`, `data-mn-validate`, `data-mn-steps`, `data-mn-billing`, `data-mn-shortcut`,
  `data-mn-spark`, `data-mn-copy`, `data-mn-icon`, `data-mn-theme-toggle`, `data-mn-otp`, `data-mn-persistent`.

## API

```js
MN.toast("Saved");                                         // neutral, 4 s
MN.toast("Paid", { type: "success" });                     // success | danger | warning
MN.toast("Deleted", { action: "Undo", onAction: restore }); // with action, 8 s
const t = MN.toast("Uploading…", { duration: 0 }); t.close(); // stays until closed

MN.busy(button);            // spinner on; clicks and Enter are ignored (no double submit)
MN.busy(button, false);     // spinner off
MN.success(button);         // check mark for 2.2 s ({ reset: false } keeps it, { label } is announced)

MN.open("#dialog-id");      // modal or drawer; focus returns to the opener on close
MN.close("#dialog-id", "ok");

MN.validate(formOrStep);    // → true/false, shows field errors, focuses the first bad field
MN.setError(input, "Email already in use");   // custom error ("" clears). Keeps the hint linked.
MN.otpError("#otp", "Code expired. We sent a new one.");  // clear + announce (message optional)

MN.announce("3 items archived");             // polite screen-reader message
MN.theme.get();             // "light" | "dark" (what's showing)
MN.theme.mode();            // "light" | "dark" | "auto" (what was chosen)
MN.theme.set("dark");       // "light" | "dark" | "auto", remembered, synced across tabs
MN.theme.toggle();

MN.icon("check");           // SVG string of a built-in icon
MN.icons;                   // list of icon names
MN.copy("text");            // copy + toast
MN.init(element);           // initialise components inside element
```

## Events

All bubble, so you can listen on the element or any parent.

| Event | Fired by | `e.detail` |
|---|---|---|
| `mn:confirm` | hold button finished | — |
| `mn:valid` | `form[data-mn-validate]` passed | `{ data: FormData, submitter }` |
| `mn:complete` | `.mn-otp` all boxes filled | `{ code }` |
| `mn:step` / `mn:finish` | `[data-mn-steps]` | `{ index, name }` / `{ button }` |
| `mn:tab` | `[data-mn-tabs]` | `{ tab, index }` |
| `mn:remove` | chip removed | `{ value }` |
| `mn:files` | drop zone | `{ files }` |
| `mn:billing` | monthly/yearly switch | `{ period }` |
| `mn:open` / `mn:close` | dialogs | `{ value }` on close |
| `mn:theme` | theme changed (on `<html>`) | `{ theme, mode }` |

## Accessibility the script handles

| Component | Keyboard | ARIA / announcements |
|---|---|---|
| Menu | Enter/Space/↓ opens on first item, ↑ on last; ↑ ↓ Home End move; Esc closes and returns focus; Tab closes | `aria-haspopup="menu"`, `aria-expanded`, `aria-controls`, `role="menu"`/`menuitem` added if missing |
| Popover (`.mn-popover` in `.mn-menu`) | as menu, focus goes to its first field | `aria-expanded`, `aria-controls` |
| Tabs | ← → Home End | `tablist`, `aria-selected`, roving `tabindex`, panels `aria-labelledby` |
| Dialog | Esc closes (unless `data-mn-persistent`) | native `<dialog>`; labelled by its first heading; focus returns to opener; backdrop only closes on a click that starts on it |
| Hold to confirm | hold Space/Enter | `aria-description`, result announced |
| Busy / success | — | `aria-busy`, `aria-disabled`, "Done" announced |
| Toast | Esc dismisses; timer pauses on hover/focus | `role="status"`, danger toasts `role="alert"` |
| Field errors | first invalid field focused | `aria-invalid`, error and hint both in `aria-describedby`; count announced if several |
| One-time code | ← → Backspace; paste anywhere fills from there | `role="group"`, per-box labels, SMS autofill on the first box |
| Wizard | focus moves to the new step's heading | step label is a live region |
| Stacked table | — | explicit table roles (CSS `display` would remove them); scrollable wrapper gets `tabindex` + `role="region"` |
| Chip remove | focus moves to the next chip | removal announced |
| Theme toggle | Space | `role="switch"` on checkbox inputs, `aria-pressed` on buttons |

## Edge cases

- **Reduced motion:** read live, not once — changing the OS setting takes effect without reload.
- **Hold to confirm** is cancelled by pointer leave, blur or key release before the time; a quick click does nothing.
- **OTP**: `data-mn-otp="alnum"` accepts letters (uppercased). Non-matching characters are dropped.
- **Drop zone**: a single-file input keeps only the first dropped file.
- **Search shortcut** (`data-mn-shortcut`): one document listener for all fields; the first *visible* field wins.
- **Toast before `<body>` exists** is queued until the DOM is ready.

## Typical flows

```js
// form → save → feedback
form.addEventListener("mn:valid", async (e) => {
  const btn = e.detail.submitter || form.querySelector("[type=submit]");
  MN.busy(btn);
  try { await api.save(Object.fromEntries(e.detail.data)); MN.success(btn); }
  catch (err) { MN.busy(btn, false); MN.toast("Couldn't save. Check your connection and try again.", { type: "danger" }); }
});

// destructive with undo
del.addEventListener("mn:confirm", () => {
  const item = remove();
  MN.toast("Deleted", { action: "Undo", onAction: () => restore(item) });
});
```
