# JavaScript

`moss-night.js` adds behavior to the components and exposes `window.MN`. No dependencies, ~30 KB unminified.

- Load it in `<head>` **without** `defer` (prevents a day/night flash). It waits for the page itself.
- It initialises every component on load and **watches the page** — elements added later by React, Vue,
  Svelte, htmx or your own code are picked up automatically. `MN.init(el)` forces it.
- Behavior is declared with attributes: `data-mn-tabs`, `data-mn-menu`, `data-mn-open`, `data-mn-close`,
  `data-mn-hold`, `data-mn-morph`, `data-mn-validate`, `data-mn-steps`, `data-mn-billing`, `data-mn-shortcut`,
  `data-mn-spark`, `data-mn-tooltip`, `data-mn-copy`, `data-mn-icon`, `data-mn-theme-toggle`.

## API

```js
MN.toast("Saved");                                         // neutral
MN.toast("Paid", { type: "success" });                     // success | danger | warning
MN.toast("Deleted", { action: "Undo", onAction: restore }); // with action (stays 6s)
MN.toast("Uploading…", { duration: 0 }).close;             // stays until you call close()

MN.busy(button);            // spinner on
MN.busy(button, false);     // spinner off
MN.success(button);         // morph into ✓, reset after 2.2s  ({ reset: false } keeps it)

MN.open("#dialog-id");      // modal or drawer
MN.close("#dialog-id", "ok");

MN.validate(formOrStep);    // → true/false, shows field errors, focuses the first bad field
MN.setError(input, "Email already in use");   // custom error ("" clears)
MN.otpError("#otp");        // shake + clear one-time code

MN.theme.get();             // "light" | "dark"
MN.theme.set("dark");       // "light" | "dark" | "auto" (follow system), remembered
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
| `mn:valid` | `form[data-mn-validate]` passed | `{ data: FormData }` |
| `mn:complete` | `.mn-otp` all digits entered | `{ code }` |
| `mn:step` / `mn:finish` | `[data-mn-steps]` | `{ index, name }` / `{ button }` |
| `mn:tab` | `[data-mn-tabs]` | `{ tab, index }` |
| `mn:remove` | chip removed | `{ value }` |
| `mn:files` | drop zone | `{ files }` |
| `mn:billing` | monthly/yearly switch | `{ period }` |
| `mn:open` / `mn:close` | dialogs | `{ value }` on close |
| `mn:theme` | theme changed (on `<html>`) | `{ theme, mode }` |

## Typical flows

```js
// form → save → feedback
form.addEventListener("mn:valid", async (e) => {
  const btn = form.querySelector("[type=submit]");
  MN.busy(btn);
  try { await api.save(Object.fromEntries(e.detail.data)); MN.success(btn); MN.toast("Saved", { type: "success" }); }
  catch (err) { MN.busy(btn, false); MN.toast("Couldn't save — try again", { type: "danger" }); }
});

// destructive with undo
del.addEventListener("mn:confirm", () => {
  const item = remove();
  MN.toast("Deleted", { action: "Undo", onAction: () => restore(item) });
});
```
