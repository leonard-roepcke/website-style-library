# Setting up a project

## 1. Tell the agent (every project)

Paste into the project's `CLAUDE.md` (Claude Code) or `AGENTS.md` (other agents):

```md
## UI
Use the Moss & Night library for ALL styling, pinned to v2.0.0:
https://github.com/leonard-roepcke/website-style-library/tree/v2.0.0
Read its AGENTS.md before writing any UI and follow it strictly.
- Theme: moss-night   (or: neutral / ./css/<company>-theme.css)
- Build every screen from its components and layout helpers.
- Custom pieces only for specialized needs, and only with --mn-* tokens.
- No gradient text, glow, decorative animation or icon-card grids.
- Every page must work on phone, tablet and laptop, in light and dark, with the keyboard.
```

## 2. Add the files

Pick **one** CSS option. The script is the same for all of them.

### a) Personal project, Moss & Night look
```html
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/leonard-roepcke/website-style-library@2/dist/moss-night.css">
  <script src="https://cdn.jsdelivr.net/gh/leonard-roepcke/website-style-library@2/dist/moss-night.js"></script>
</head>
```
`@2` follows new 2.x releases. Fine here; see [versioning](versioning.md).

### b) Company or client site — pinned, own brand
```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/leonard-roepcke/website-style-library@2.0.0/dist/core.css">
<link rel="stylesheet" href="/css/acme-theme.css">   <!-- from dist/themes/_template.css -->
<script src="https://cdn.jsdelivr.net/gh/leonard-roepcke/website-style-library@2.0.0/dist/moss-night.js"></script>
```
Or use `dist/neutral.css` instead of `core.css` + theme for an unbranded internal tool.
How to write the theme: [theming.md](theming.md).

### c) Self-hosted (no CDN)
Copy `dist/` (keep `fonts/` next to the CSS) into the project, e.g. `public/vendor/moss-night/2.0.0/`, and link
the files from there. Fonts are self-hosted already; nothing is loaded from Google.

### Vite / React / Vue / Svelte / Next / Astro
Put the tags in `index.html` (or the root layout's `<head>`). Nothing to install.
Your own CSS (CSS modules, plain files, Tailwind's output) is unlayered, so it wins over the library
without specificity tricks. If you use cascade layers yourself, add `@layer mn, app;` before them.

```jsx
export function Stat({ label, value, delta }) {
  return (
    <div className="mn-card mn-stat">
      <span className="mn-stat__label">{label}</span>
      <span className="mn-stat__value">{value}</span>
      {delta && <span className="mn-stat__delta mn-stat__delta--up">{delta}</span>}
    </div>
  );
}

// custom events need a ref
function DeleteButton({ onDelete }) {
  const ref = useRef(null);
  useEffect(() => { const b = ref.current; b.addEventListener("mn:confirm", onDelete); return () => b.removeEventListener("mn:confirm", onDelete); }, [onDelete]);
  return <button ref={ref} className="mn-btn mn-btn--secondary mn-btn--danger" data-mn-hold>Hold to delete</button>;
}
```
Notes: keep `data-mn-*` and `aria-*` attributes exactly. Icons: `<i data-mn-icon="home" />`.
Use `MN.toast()`, `MN.open()` etc. from event handlers (`window.MN`).

## 3. Start from a template
Copy the closest file from `templates/` and change the links from `../dist/…` to your chosen URLs.
Replace all sample content: names, prices, product claims.
