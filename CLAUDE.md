# CLAUDE.md

This repository is the **Moss & Night** component library. All rules for building UI with it — in this
repo or in any project that uses it — are in AGENTS.md. Follow them strictly, including the **Never** list:

@AGENTS.md

## Working on the library itself

- Edit `src/` (CSS) and `dist/moss-night.js`. Never hand-edit the generated `dist/*.css` files.
- After any CSS change run `node build.mjs`. It lints first and fails on raw colors outside
  `src/themes/`, incomplete themes, or a version mismatch between `package.json` and the script.
- Follow [docs/adding-components.md](docs/adding-components.md) for new components and
  [docs/versioning.md](docs/versioning.md) for releases (every release gets a git tag).
- Check changes in `index.html` with **both** themes (theme switch in the Tokens section), in light and
  dark, at 390 / 820 / 1366 px, and with the keyboard only.
- Decorative effects never go into `src/components/`. If one is explicitly requested, it goes in
  `src/addons/` as opt-in.
