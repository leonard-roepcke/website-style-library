# Adding to the library

The library grows when a project needs something general-purpose that isn't here yet.
**Ask the owner first**, then:

1. **Check it really is new.** Could existing parts be combined? Prefer that.
2. **CSS** → the matching file in `src/components/`, inside its `@layer mn.components { … }` block.
   Never edit `dist/*.css` — it is generated.
   - Class `mn-<name>`, parts `mn-<name>__<part>`, variants `mn-<name>--<variant>`, states `is-<state>` or ARIA attributes.
   - Tokens only. No raw colors (the build fails), no new px sizes where a token exists.
     A genuinely new value → add a token: structure to `src/foundation.css`, color to **every** theme in both modes.
   - Hairline borders, `--mn-r` corners, shadow only if it floats.
   - Motion through `--mn-fast/med/slow` so reduced motion works. No infinite animations except loading indicators.
   - Visible `:focus-visible` (inherited from base — don't remove it), works in forced-colors mode.
   - Numbers that change or get compared: `font-variant-numeric: tabular-nums`.
   - Must work at 390 / 820 / 1366 px, in light and dark, in **both** shipped themes.
3. **Behavior** (only if needed) → `dist/moss-night.js`:
   - Opt-in with a `data-mn-<name>` attribute; add an `init<Name>` function to the `REG` list.
   - Fire `mn:<event>` events (bubbling) instead of taking callbacks.
   - Full keyboard support and ARIA per the WAI-ARIA Authoring Practices pattern.
   - Never overwrite `innerHTML` of elements the page owns; layer on top or toggle classes/attributes.
   - Must work with elements added later and when initialised twice.
4. **Docs**:
   - `docs/components.md` — when to use + markup to copy.
   - `index.html` — a live demo block (`data-demo` / `data-live`).
   - `llms.txt` — add the class name.
   - `AGENTS.md` — only if it changes a rule or decision.
5. **Build + version**: `node build.mjs`, then follow the release steps in [versioning.md](versioning.md).

## What does NOT get added to the core
Gradient or animated text, glows, blobs, glass/blur surfaces, parallax, scroll-triggered reveals,
confetti, typewriter effects, decorative icon tiles. If a campaign page needs one, it goes in
`src/addons/` and is documented as opt-in.

## Icons
Add to the `I` object in `moss-night.js`: 24×24 viewBox, stroke 2, round caps, no fill. Add the name to the list in `docs/components.md`.
