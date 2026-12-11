// Requires playwright (devDependency). Set PW_CHROME to use an installed Chrome instead of Playwright's Chromium.
// Full-page screenshots for visual regression. usage: node shots.mjs <base> <routes.txt> <keyroutes.txt> <outdir>
import { chromium } from "@playwright/test";
import fs from "node:fs";
const [base, routesFile, keyFile, outDir] = process.argv.slice(2);
const read = (f) => fs.readFileSync(f, "utf8").split("\n").map((s) => s.trim()).filter(Boolean);
const routes = read(routesFile), key = read(keyFile);
fs.mkdirSync(outDir, { recursive: true });
const jobs = [];
for (const r of routes) for (const w of [390, 1440]) jobs.push({ r, w, theme: "light" });
for (const r of key) for (const w of [375, 768, 1024, 1920]) jobs.push({ r, w, theme: "light" });
for (const r of key) for (const w of [390, 1440]) jobs.push({ r, w, theme: "dark" });
const browser = await chromium.launch({ executablePath: process.env.PW_CHROME || undefined });
let i = 0;
async function worker() {
  while (i < jobs.length) {
    const { r, w, theme } = jobs[i++];
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, reducedMotion: "reduce", colorScheme: theme });
    await ctx.addInitScript((t) => localStorage.setItem("stagifi-theme", t), theme);
    await ctx.route(/googletagmanager|clarity\.ms|tawk\.to|google-analytics|google\.com\/maps/, (x) => x.abort());
    const page = await ctx.newPage();
    try {
      await page.goto(base + r, { waitUntil: "load", timeout: 60000 });
      await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo({ top: y, behavior: "instant" }); await new Promise((res) => setTimeout(res, 120)); } window.scrollTo({ top: 0, behavior: "instant" }); });
      await page.evaluate(() => Promise.all([...document.images].map((im) => im.complete ? 0 : new Promise((res) => { im.onload = im.onerror = res; setTimeout(res, 15000); }))));
      // freeze carousels/marquees/videos so the comparison is about layout, not timing
      await page.addStyleTag({ content: "*,*::before,*::after{animation-play-state:paused!important;transition:none!important;caret-color:transparent!important} video{visibility:hidden!important} .swiper-wrapper{transform:none!important}" });
      await page.waitForTimeout(800);
      const name = `${theme}-${w}-${r.replace(/^\/|\/$/g, "").replace(/\//g, "_") || "home"}.png`;
      await page.screenshot({ path: `${outDir}/${name}`, fullPage: true });
    } catch (e) { console.log("fail", r, w, theme, e.message.slice(0, 100)); }
    await ctx.close();
  }
}
await Promise.all([worker(), worker(), worker()]);
await browser.close();
console.log("done", jobs.length);
