# Setting up a project

## 1. Tell the AI (every project)

Paste into the project's `CLAUDE.md` (Claude Code) or `AGENTS.md` (other agents):

```md
## UI
Use the Moss & Night library for ALL styling:
https://github.com/leonard-roepcke/website-style-library
Read its AGENTS.md before writing any UI.
- Build every screen from its components and layout helpers.
- Custom pieces only for specialized needs, and only with its --mn-* tokens.
- Every page must work on phone, tablet and laptop, in day and night.
```

## 2. Add the files

### Plain HTML / any server-rendered site
```html
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/leonard-roepcke/website-style-library@1/dist/moss-night.css">
  <script src="https://cdn.jsdelivr.net/gh/leonard-roepcke/website-style-library@1/dist/moss-night.js"></script>
</head>
```

### Vite / React / Vue / Svelte / Next / Astro
Put the same two tags in `index.html` (or the root layout's `<head>`). Nothing to install.
Then write components with the library's classes:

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

### Offline / no CDN
Copy `dist/moss-night.css` and `dist/moss-night.js` into the project (e.g. `public/`) and link them.
The font loads from Google Fonts; without internet it falls back to the system font.

### Pin a version
`@1` = newest 1.x. For a fixed version: `@1.0.0`.

## 3. Start from a template
Copy the closest file from `templates/` and change the links from `../dist/…` to the CDN URLs.
