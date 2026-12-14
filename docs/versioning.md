# Versions: pinning vs. floating

The CDN URL decides which code a site runs. Pick on purpose.

| URL part | Resolves to | Changes under you? | Use for |
|---|---|---|---|
| `@2.0.0` | exactly that release | **Never** | Company and client sites, anything in production |
| `@2.0` | newest 2.0.x (fixes only) | Bug fixes | Personal sites you check now and then |
| `@2` | newest 2.x (fixes + new components) | Fixes and additions, no breaking changes | Personal projects, prototypes |
| `@main` / no version | whatever is on `main` right now | **Anything, any time** | Never |

"No breaking changes" is a promise, not a guarantee. A fix to spacing or a color token can still shift
a page you've tuned. That's fine on a side project and not fine on a client's checkout, so pin there.

## Production recipe

```html
<link rel="stylesheet"
      href="https://cdn.jsdelivr.net/gh/leonard-roepcke/website-style-library@2.0.0/dist/moss-night.css"
      integrity="sha384-…" crossorigin="anonymous">
<script src="https://cdn.jsdelivr.net/gh/leonard-roepcke/website-style-library@2.0.0/dist/moss-night.js"
        integrity="sha384-…" crossorigin="anonymous"></script>
```

- `integrity` makes the browser refuse a file that isn't byte-for-byte the one you tested. jsDelivr shows
  the hash for each file (or run `openssl dgst -sha384 -binary FILE | openssl base64 -A`). Only use SRI with
  exact versions — a floating tag's file changes and then fails the check.
- Better still for a company site: copy `dist/` into the project (`public/vendor/moss-night/2.0.0/`) so it
  doesn't depend on a third-party CDN at all. Keep the `fonts/` folder next to the CSS.
- To upgrade: read [CHANGELOG.md](../CHANGELOG.md), change the version in one place, check the pages, ship.

## How releases are cut (owner)

1. Update `version` in `package.json` **and** `version:` in `dist/moss-night.js` (the build checks they match).
2. `node build.mjs` — lints, then writes `dist/`.
3. Add a `CHANGELOG.md` entry. Breaking class/markup/token change → major. New component or token → minor. Fix → patch.
4. Commit, then tag **every** release: `git tag v2.0.1 && git push --tags`.
   jsDelivr resolves `@2` / `@2.0` from git tags only. A release without a tag never reaches anyone.
   (v1.0.1 was committed but never tagged, so `@1` still serves 1.0.0.)
5. Floating tags are cached by the CDN for a while (hours, sometimes longer); purge them after tagging:
   `https://purge.jsdelivr.net/gh/leonard-roepcke/website-style-library@2/dist/moss-night.css` (and `.js`, `core.css`).
