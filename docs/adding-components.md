# Adding to the library

The library grows when a project needs something general-purpose that isn't here yet.
**Ask the owner first**, then:

1. **Check it really is new.** Could existing parts be combined? Prefer that.
2. **CSS** → `dist/moss-night.css`, in the matching numbered section.
   - Class `mn-<name>`, parts `mn-<name>__<part>`, variants `mn-<name>--<variant>`.
   - Only tokens (`var(--mn-…)`). No new colors — if one is truly needed, add a token for **both** day and night.
   - Hairline borders, `--mn-r` corners, shadow only if it floats.
   - Must work at 390 / 820 / 1366 px and in day + night. Visible focus. Respect reduced motion.
3. **Behavior** (only if needed) → `dist/moss-night.js`:
   - Opt-in with a `data-mn-<name>` attribute; add an `init<Name>` function to the `REG` list.
   - Fire `mn:<event>` events (bubbling) instead of taking callbacks.
   - Must work with keyboard and with elements added later.
4. **Docs**:
   - `docs/components.md` — when to use + markup to copy.
   - `index.html` — a live demo block (`data-demo` / `data-live`).
   - `llms.txt` — add the class name.
   - `AGENTS.md` — only if it changes a design decision.
5. **Version**: new component → minor (`1.1.0`), fix → patch (`1.0.1`), breaking class/markup change → major.
   Add a line to `CHANGELOG.md`, commit, then `git tag v1.1.0 && git push --tags`.
   jsDelivr picks up `@1` within ~12 hours (purge: `https://purge.jsdelivr.net/gh/leonard-roepcke/website-style-library@1/dist/moss-night.css`).

## Icons
Add to the `I` object in `moss-night.js`: 24×24 viewBox, stroke 2, round caps, no fill. Add the name to the list in `docs/components.md`.
