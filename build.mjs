#!/usr/bin/env node
// Zero-dependency build for Moss & Night.
//   node build.mjs          → writes dist/
//   node build.mjs --check  → lint only (exit 1 on problems), no writes
//
// What it does:
//  1. Concatenates src/ into the dist bundles, in cascade-layer order.
//  2. Copies each theme's  :root[data-theme="dark"] { … }  block into a
//     prefers-color-scheme media query, so dark values are written once.
//  3. Lints: no raw colors outside src/themes, every theme defines every
//     color token in both modes, JS and package.json versions match.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));
const read = (p) => readFileSync(join(ROOT, p), "utf8");
const pkg = JSON.parse(read("package.json"));
const VERSION = pkg.version;
const checkOnly = process.argv.includes("--check");

const CORE = [
  "src/layers.css",
  "src/foundation.css",
  "src/base.css",
  "src/layout.css",
  "src/components/text.css",
  "src/components/buttons.css",
  "src/components/forms.css",
  "src/components/surfaces.css",
  "src/components/data.css",
  "src/components/navigation.css",
  "src/components/overlays.css",
  "src/components/page-blocks.css",
  "src/utilities.css",
];
const THEMES = readdirSync(join(ROOT, "src/themes")).filter((f) => f.endsWith(".css") && !f.startsWith("_")).map((f) => f.replace(/\.css$/, ""));

const COLOR_TOKENS = ["bg", "surface", "surface-2", "ink", "muted", "line", "line-strong", "accent", "accent-hover", "on-accent",
  "danger", "success", "warning", "info", "on-status", "highlight", "shadow-sm", "shadow", "backdrop"];

const problems = [];
const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, "");

// ---- lint: raw colors only in themes
for (const f of [...CORE, "src/addons/campaign.css"]) {
  const css = stripComments(read(f));
  css.split("\n").forEach((line, i) => {
    if (/#[0-9a-fA-F]{3,8}\b/.test(line) || /\b(rgba?|hsla?|oklch|lab)\(/.test(line)) {
      problems.push(`${f}:${i + 1} raw color outside a theme → use a --mn-* token\n    ${line.trim()}`);
    }
  });
}

// ---- lint: themes are complete
function themeBlocks(css) {
  const light = (css.match(/:root\s*\{([^}]*)\}/) || [])[1] || "";
  const dark = (css.match(/:root\[data-theme="dark"\]\s*\{([^}]*)\}/) || [])[1] || "";
  return { light, dark };
}
for (const t of THEMES) {
  const { light, dark } = themeBlocks(stripComments(read(`src/themes/${t}.css`)));
  for (const tok of COLOR_TOKENS) {
    const re = new RegExp(`--mn-${tok}\\s*:`);
    if (!re.test(light)) problems.push(`src/themes/${t}.css: light block is missing --mn-${tok}`);
    if (!re.test(dark)) problems.push(`src/themes/${t}.css: dark block is missing --mn-${tok}`);
  }
}

// ---- lint: versions agree
const jsVersion = (read("dist/moss-night.js").match(/version:\s*"([^"]+)"/) || [])[1];
if (jsVersion !== VERSION) problems.push(`dist/moss-night.js says version ${jsVersion}, package.json says ${VERSION}`);

if (problems.length) {
  console.error(`✗ ${problems.length} problem(s):\n` + problems.map((p) => "  " + p).join("\n"));
  process.exit(1);
}
console.log("✓ lint passed");
if (checkOnly) process.exit(0);

// ---- build
const banner = (what) => `/*!
 * Moss & Night v${VERSION} — ${what}
 * https://github.com/leonard-roepcke/website-style-library · MIT
 * Built from src/ by build.mjs — edit src/, not this file.
 */
`;

function theme(name, fontsPath) {
  let css = read(`src/themes/${name}.css`).replaceAll("{{FONTS}}", fontsPath);
  // copy the dark block into an "auto" media query (written once in source)
  css = css.replace(/(\s*):root\[data-theme="dark"\]\s*\{([^}]*)\}/, (m, ws, body) =>
    `${m}${ws}@media (prefers-color-scheme: dark) {${ws}  :root:not([data-theme="light"]) {${body.replace(/\n/g, "\n  ")}}${ws}}`);
  return css;
}
const core = CORE.map(read).join("\n");

const out = {
  "dist/core.css": banner("core (foundation + components, no theme). Load a theme after it.") + core,
  "dist/addons/campaign.css": banner("campaign add-on (optional)") + read("src/addons/campaign.css"),
  "dist/themes/_template.css": read("src/themes/_template.css"),
};
for (const t of THEMES) {
  out[`dist/themes/${t}.css`] = banner(`theme "${t}" — load after core.css`) + theme(t, "../fonts");
  out[`dist/${t}.css`] = banner(`core + "${t}" theme (drop-in bundle)`) + read("src/layers.css") + theme(t, "fonts") + "\n" + core;
}
for (const [file, css] of Object.entries(out)) {
  mkdirSync(join(ROOT, dirname(file)), { recursive: true });
  writeFileSync(join(ROOT, file), css);
  console.log(`  ${file.padEnd(28)} ${(Buffer.byteLength(css) / 1024).toFixed(1)} KB`);
}
