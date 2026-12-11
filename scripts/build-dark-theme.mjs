#!/usr/bin/env node
/**
 * Generates src/app/theme-dark.css from src/app/globals.css.
 *
 * Every rule's colour-related declarations are copied, in their original order, under
 * `:root[data-theme="dark"]`, with their colours remapped for a dark surface:
 *   backgrounds   light → deep navy        (dark ones are kept)
 *   text / icons  dark  → light            (light ones are kept)
 *   borders       light → subtle dark line
 *   shadows       tinted → black, white glows dimmed
 * Unchanged declarations are copied too, so the cascade between rules stays the same as in light mode.
 *
 * Re-run after editing globals.css:  npm run theme:dark
 * Hand-tuned dark styles belong in src/app/theme-dark-manual.css, not in the generated file.
 */
import fs from "node:fs";
import path from "node:path";
import postcss from "postcss";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SRC = path.join(root, "src/app/globals.css");
const OUT = path.join(root, "src/app/theme-dark.css");
const P = ':root[data-theme="dark"]';

/* ---------- colour maths ---------- */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
function parseColor(str) {
  const s = str.trim().toLowerCase();
  if (s === "white") return { r: 255, g: 255, b: 255, a: 1 };
  if (s === "black") return { r: 0, g: 0, b: 0, a: 1 };
  let m = s.match(/^#([0-9a-f]{3,8})$/);
  if (m) {
    let h = m[1];
    if (h.length === 3 || h.length === 4) h = [...h].map((c) => c + c).join("");
    if (h.length !== 6 && h.length !== 8) return null;
    return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16), a: h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1 };
  }
  m = s.match(/^rgba?\(([^)]+)\)$/);
  if (m) {
    const parts = m[1].split(/[\s,/]+/).filter(Boolean);
    const num = (p, max) => (p.endsWith("%") ? (parseFloat(p) / 100) * max : parseFloat(p));
    return { r: num(parts[0], 255), g: num(parts[1], 255), b: num(parts[2], 255), a: parts[3] !== undefined ? num(parts[3], 1) : 1 };
  }
  return null;
}
function toHsl({ r, g, b }) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l };
  const d = max - min, s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: h * 60, s, l };
}
function fromHsl(h, s, l) {
  const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return { r: Math.round(f(0) * 255), g: Math.round(f(8) * 255), b: Math.round(f(4) * 255) };
}
const fmt = ({ r, g, b }, a) => (a >= 1 ? `#${[r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}` : `rgba(${Math.round(r)},${Math.round(g)},${Math.round(b)},${+a.toFixed(3)})`);

// Neutral colours (no hue) take the site navy: page #112445, cards #1a2f53 (see the tokens in theme-dark-manual.css).
const NAVY_H = 218;
const hueOf = (hsl) => (hsl.s < 0.04 ? NAVY_H : hsl.h);

const maps = {
  bg(c) {
    const hsl = toHsl(c);
    if (hsl.l < 0.55) return null;
    // Pure white is what cards and panels use in light mode: it becomes the card navy, a step
    // lighter than the page, so cards stand out from the page as they do in light mode.
    if (hsl.l > 0.995) return fmt(fromHsl(NAVY_H, 0.52, 0.215), c.a);
    const l = 0.17 + (1 - hsl.l) * 0.45;
    // Other near-whites (the light theme's page colours) become the page navy.
    const neutral = hsl.s < 0.04 || hsl.l > 0.9;
    const s = neutral ? 0.6 : clamp(hsl.s * 0.7, 0.45, 0.7);
    return fmt(fromHsl(neutral ? NAVY_H : hsl.h, s, l), c.a);
  },
  fg(c) {
    const hsl = toHsl(c);
    if (hsl.l > 0.52) return null;
    const l = clamp(0.95 - hsl.l * 0.62, 0.62, 0.95);
    const s = hsl.s < 0.04 ? 0.3 : clamp(hsl.s, 0, 0.85);
    return fmt(fromHsl(hueOf(hsl), s, l), c.a);
  },
  line(c) {
    const hsl = toHsl(c);
    if (hsl.l < 0.62) return null;
    const l = 0.27 + (1 - hsl.l) * 0.35;
    const neutral = hsl.s < 0.04 || hsl.l > 0.85;
    return fmt(fromHsl(neutral ? NAVY_H : hsl.h, neutral ? 0.5 : clamp(hsl.s * 0.6, 0.35, 0.55), l), c.a);
  },
  shadow(c) {
    const hsl = toHsl(c);
    if (hsl.l > 0.9) return fmt(c, c.a * 0.25); // white glows / inset highlights
    return `rgba(0,0,0,${+clamp(c.a * 2, 0, 0.7).toFixed(3)})`;
  },
};

const COLOR_RE = /#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|\b(?:white|black)\b/g;
function remap(value, kind) {
  // Leave url(...) contents untouched.
  return value.split(/(url\([^)]*\))/).map((part) => part.startsWith("url(") ? part : part.replace(COLOR_RE, (m) => {
    const c = parseColor(m);
    if (!c) return m;
    return maps[kind](c) ?? m;
  })).join("");
}

function kindFor(prop) {
  if (/^--/.test(prop)) {
    if (/(^|-)(bg|panel|soft|surface|mint|chip|icon-bg|paper|card|home-bg)\b/.test(prop)) return "bg";
    if (/(^|-)(ink|body|muted|text|gray|grey|footer-text|heading)\b/.test(prop)) return "fg";
    if (/(^|-)(line|border|rule)\b/.test(prop)) return "line";
    return null; // brand accents and gradients keep their colours
  }
  if (/^background/.test(prop)) return "bg";
  if (/^(color|fill|stroke|caret-color|-webkit-text-fill-color|text-decoration-color|accent-color)$/.test(prop)) return "fg";
  if (/^(border|outline|column-rule)/.test(prop)) return "line";
  if (/^(box-shadow|text-shadow)$/.test(prop)) return "shadow";
  return null;
}

/* ---------- selectors ---------- */
function prefix(sel) {
  sel = sel.trim();
  if (/^html\b/.test(sel)) return sel.replace(/^html/, 'html[data-theme="dark"]');
  if (/^:root\b/.test(sel)) return sel.replace(/^:root/, P);
  // Pseudo-elements cannot live inside :is(), so keep them outside.
  const m = sel.match(/^(.*?)((?:::?(?:before|after|placeholder|selection|marker|backdrop|-webkit-[\w-]+|file-selector-button))+)$/);
  const [base, pseudo] = m ? [m[1], m[2]] : [sel, ""];
  if (!base) return `${P}${pseudo}`;
  return `${P} :is(${base})${pseudo}`;
}

/* ---------- walk ---------- */
const css = fs.readFileSync(SRC, "utf8");
const ast = postcss.parse(css, { from: SRC });
const out = postcss.root();
let count = 0;

function copyRule(rule, parent) {
  const decls = [];
  // Gradient text (background-clip: text) is a foreground colour: keep it as designed.
  const clipText = rule.some((n) => n.type === "decl" && /background-clip$/.test(n.prop) && /text/.test(n.value));
  rule.each((node) => {
    if (node.type !== "decl") return;
    let kind = kindFor(node.prop);
    if (clipText && kind === "bg") kind = null;
    if (!kind) return;
    const value = remap(node.value, kind);
    // Copy every colour-family declaration (changed or not) so later rules still win as before;
    // custom properties are only copied when they actually change.
    if (node.prop.startsWith("--") && value === node.value) return;
    decls.push(postcss.decl({ prop: node.prop, value, important: node.important }));
  });
  if (!decls.length) return;
  const selector = rule.selectors.map(prefix).join(",\n");
  const r = postcss.rule({ selector });
  decls.forEach((d) => r.append(d));
  parent.append(r);
  count++;
}

function walk(container, parent) {
  container.each((node) => {
    if (node.type === "rule") {
      if (node.parent?.type === "atrule" && /keyframes$/.test(node.parent.name)) return;
      copyRule(node, parent);
    } else if (node.type === "atrule") {
      if (/keyframes$|^theme$|^import$|^font-face$/.test(node.name)) return;
      const at = postcss.atRule({ name: node.name, params: node.params });
      walk(node, at);
      if (at.nodes?.length) parent.append(at);
    }
  });
}
walk(ast, out);

const header = `/* GENERATED by scripts/build-dark-theme.mjs from globals.css: do not edit by hand.
   Run \`npm run theme:dark\` after changing globals.css. Hand-tuned dark styles: theme-dark-manual.css */\n\n`;
fs.writeFileSync(OUT, header + out.toString().replace(/\n{3,}/g, "\n\n") + "\n");
console.log(`theme-dark.css: ${count} rules`);
