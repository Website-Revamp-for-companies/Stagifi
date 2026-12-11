#!/usr/bin/env node
/**
 * Creates web-ready WebP siblings for oversized PNG/JPEG sources in /public.
 *
 *   node scripts/optimize-images.mjs            # convert, skip files that are already done
 *   node scripts/optimize-images.mjs --force    # re-encode everything
 *
 * - Originals are kept untouched as masters; pages reference the .webp sibling.
 * - The virtual tour (multires panorama tiles) and animated images are never touched.
 * - Product screenshots and UI graphics use a higher quality so text stays crisp;
 *   photos and renders use a high photographic quality. Images wider than MAX_WIDTH
 *   are scaled down (next/image produces the smaller responsive widths on demand).
 * - A WebP that is not at least 30% smaller is discarded and the original stays in use.
 * - A JSON report is written to scripts/reports/image-optimization.json.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const PUBLIC = path.join(ROOT, "public");
const MIN_BYTES = 200 * 1024; // smaller sources are left alone
const MAX_WIDTH = 2400;
const MIN_SAVING = 0.3; // keep the original unless the WebP is at least 30% smaller
const SKIP = [/^virtual-tour\//, /stagifi-logo/, /\/brand\//];
/** UI captures and product graphics: keep edges and small text sharp. */
const CRISP = [/^listingiq-screens\//, /^product-graphics\//, /^solution-graphics\//, /^listingiq-[a-z-]+\.png$/];
const force = process.argv.includes("--force");

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const rel = path.relative(PUBLIC, full).split(path.sep).join("/");
    if (SKIP.some((re) => re.test(rel))) continue;
    if (entry.isDirectory()) walk(full, out);
    else if (/\.(png|jpe?g)$/i.test(entry.name) && fs.statSync(full).size >= MIN_BYTES) out.push(rel);
  }
  return out;
}

const report = [];
for (const rel of walk(PUBLIC)) {
  const src = path.join(PUBLIC, rel);
  const dest = src.replace(/\.(png|jpe?g)$/i, ".webp");
  // A .png and a .jpg with the same name would both map to one .webp: leave such pairs alone.
  const stem = src.replace(/\.(png|jpe?g)$/i, "");
  if ([".png", ".jpg", ".jpeg", ".PNG", ".JPG"].filter((ext) => fs.existsSync(stem + ext)).length > 1) { report.push({ src: rel, skipped: "name collision" }); continue; }
  if (fs.existsSync(dest) && !force) { report.push({ src: rel, skipped: "exists" }); continue; }
  const crisp = CRISP.some((re) => re.test(rel));
  const meta = await sharp(src).metadata();
  const pipeline = sharp(src).rotate();
  if ((meta.width ?? 0) > MAX_WIDTH) pipeline.resize({ width: MAX_WIDTH, withoutEnlargement: true });
  await pipeline
    .webp(crisp ? { quality: 90, alphaQuality: 100, effort: 6, smartSubsample: true } : { quality: 84, alphaQuality: 100, effort: 6, smartSubsample: true })
    .toFile(dest);
  const before = fs.statSync(src).size, after = fs.statSync(dest).size;
  if (after > before * (1 - MIN_SAVING)) {
    // Not worth swapping a reference (and risking any quality change) for a small gain.
    fs.unlinkSync(dest);
    report.push({ src: rel, skipped: `saving under ${MIN_SAVING * 100}%`, beforeKB: Math.round(before / 1024), wouldBeKB: Math.round(after / 1024) });
    continue;
  }
  const out = await sharp(dest).metadata();
  report.push({ src: rel, webp: path.relative(PUBLIC, dest), width: meta.width, height: meta.height, outWidth: out.width, outHeight: out.height, alpha: !!meta.hasAlpha, quality: crisp ? 90 : 84, beforeKB: Math.round(before / 1024), afterKB: Math.round(after / 1024), saved: `${Math.round((1 - after / before) * 100)}%` });
  console.log(`${rel}  ${Math.round(before / 1024)} KB -> ${Math.round(after / 1024)} KB`);
}
fs.mkdirSync(path.join(ROOT, "scripts/reports"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "scripts/reports/image-optimization.json"), JSON.stringify(report, null, 2) + "\n");
